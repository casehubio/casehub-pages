# Kafka data provider for the backend data module

**Issue:** casehubio/casehub-pages#91
**Date:** 2026-12-01

## Summary

New `backend/data-kafka/` module implementing the `DataProvider` SPI for
Kafka topics. Two consumption modes: rolling window (time-bounded event
buffer) and materialized table (latest-per-key). JSON deserialization
only. Consumers start eagerly at boot; `query()` returns a snapshot from
the buffer with in-memory filtering.

## Problem

The data module has providers for SQL, Prometheus, JSON, and IoTDB but
no streaming data source. Kafka is the most common event backbone. The
`DataProvider` SPI is synchronous request-response — `query()` returns a
`QueryResult` — so a Kafka provider must bridge the gap by maintaining
an internal buffer and returning snapshots from it.

## Design

### Module structure

```
backend/data-kafka/
  pom.xml
  src/main/java/io/casehub/pages/data/kafka/
    KafkaConfig.java           — @ConfigMapping, per-dataset config
    DatasetConfig.java         — single dataset config record
    KafkaDataProvider.java     — @ApplicationScoped implements DataProvider
    KafkaDatasetConsumer.java  — per-dataset consumer thread + buffer
    WindowBuffer.java          — time-bounded ring buffer (window mode)
    TableBuffer.java           — key→row map (table mode)
    JsonRecordMapper.java      — JSON → columns + rows
    InMemoryFilter.java        — FilterExpression evaluator
  src/test/java/io/casehub/pages/data/kafka/
    WindowBufferTest.java
    TableBufferTest.java
    JsonRecordMapperTest.java
    InMemoryFilterTest.java
    KafkaDataProviderTest.java
```

### Configuration

```java
@ConfigMapping(prefix = "casehub.pages.data.kafka")
public interface KafkaConfig {
    @WithDefault("localhost:9092")
    String bootstrapServers();

    Map<String, DatasetConfig> datasets();
}
```

```java
public interface DatasetConfig {
    String topic();

    @WithDefault("pages-consumer")
    String groupId();

    @WithDefault("window")
    String mode();  // "window" | "table"

    @WithDefault("300")
    int windowSeconds();

    @WithDefault("10000")
    int maxRecords();

    @WithDefault("json")
    String format();

    Optional<String> keyField();  // for table mode: which JSON field is the key
                                  // (defaults to Kafka record key if absent)
}
```

Example `application.properties`:

```properties
casehub.pages.data.kafka.bootstrap-servers=localhost:9092

casehub.pages.data.kafka.datasets.events.topic=user-events
casehub.pages.data.kafka.datasets.events.group-id=pages-events
casehub.pages.data.kafka.datasets.events.mode=window
casehub.pages.data.kafka.datasets.events.window-seconds=300

casehub.pages.data.kafka.datasets.inventory.topic=product-state
casehub.pages.data.kafka.datasets.inventory.group-id=pages-inventory
casehub.pages.data.kafka.datasets.inventory.mode=table
```

### KafkaDataProvider

```java
@ApplicationScoped
public class KafkaDataProvider implements DataProvider {

    @Inject KafkaConfig config;

    private Map<String, KafkaDatasetConsumer> consumers;

    @PostConstruct
    void init() {
        consumers = new HashMap<>();
        for (var entry : config.datasets().entrySet()) {
            String name = entry.getKey();
            DatasetConfig ds = entry.getValue();
            consumers.put(name, new KafkaDatasetConsumer(
                config.bootstrapServers(), ds));
            consumers.get(name).start();
        }
    }

    @PreDestroy
    void shutdown() {
        consumers.values().forEach(KafkaDatasetConsumer::stop);
    }

    @Override
    public String type() { return "kafka"; }

    @Override
    public boolean canHandle(String dataSetId) {
        return consumers.containsKey(dataSetId);
    }

    @Override
    public QueryResult query(DataSetLookup lookup) {
        KafkaDatasetConsumer consumer = consumers.get(lookup.dataSetId());
        if (consumer == null) {
            throw new DataQueryException("INVALID_QUERY",
                "No Kafka dataset configured: " + lookup.dataSetId());
        }
        DataSetResult snapshot = consumer.snapshot();

        List<DataSetOp> remaining = new ArrayList<>();
        DataSetResult filtered = snapshot;
        for (DataSetOp op : lookup.operations()) {
            if (op instanceof FilterOp filterOp) {
                filtered = InMemoryFilter.apply(filtered, filterOp);
            } else {
                remaining.add(op);
            }
        }
        return new QueryResult(filtered, remaining);
    }
}
```

### KafkaDatasetConsumer

One instance per configured dataset. Owns a daemon thread that polls
Kafka and writes to either a `WindowBuffer` or `TableBuffer`.

```java
public class KafkaDatasetConsumer {

    private final DatasetConfig config;
    private final String bootstrapServers;
    private final Object buffer;  // WindowBuffer or TableBuffer
    private volatile boolean running;
    private Thread pollThread;
    private JsonRecordMapper mapper;

    void start() {
        running = true;
        pollThread = new Thread(this::pollLoop, "kafka-" + config.topic());
        pollThread.setDaemon(true);
        pollThread.start();
    }

    void stop() {
        running = false;
        if (pollThread != null) pollThread.interrupt();
    }

    DataSetResult snapshot() {
        if (buffer instanceof WindowBuffer wb) return wb.snapshot();
        if (buffer instanceof TableBuffer tb) return tb.snapshot();
        throw new IllegalStateException("No buffer");
    }

    private void pollLoop() {
        Properties props = new Properties();
        props.put(ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        props.put(ConsumerConfig.GROUP_ID_CONFIG, config.groupId());
        props.put(ConsumerConfig.KEY_DESERIALIZER_CLASS_CONFIG,
            StringDeserializer.class.getName());
        props.put(ConsumerConfig.VALUE_DESERIALIZER_CLASS_CONFIG,
            StringDeserializer.class.getName());
        props.put(ConsumerConfig.AUTO_OFFSET_RESET_CONFIG, "latest");

        try (KafkaConsumer<String, String> consumer =
                new KafkaConsumer<>(props)) {
            consumer.subscribe(List.of(config.topic()));
            while (running) {
                ConsumerRecords<String, String> records =
                    consumer.poll(Duration.ofMillis(500));
                for (ConsumerRecord<String, String> record : records) {
                    addToBuffer(record);
                }
            }
        }
    }

    private void addToBuffer(ConsumerRecord<String, String> record) {
        if (mapper == null) {
            mapper = JsonRecordMapper.discover(record.value());
        }
        List<String> row = mapper.map(record.value());
        if (buffer instanceof WindowBuffer wb) {
            wb.add(row);
        } else if (buffer instanceof TableBuffer tb) {
            String key = resolveKey(record);
            tb.put(key, row);
        }
    }
}
```

### WindowBuffer

Time-bounded ring buffer. Thread-safe via `ReadWriteLock`.

- `add(row)` — append with current timestamp, evict expired
- `snapshot()` — read lock, copy all current rows + columns to `DataSetResult`
- Eviction: on each `add()`, remove rows older than `windowSeconds`
- Capacity: hard cap at `maxRecords` — oldest evicted first

### TableBuffer

Key→row map. Thread-safe via `ConcurrentHashMap`.

- `put(key, row)` — upsert
- `snapshot()` — copy all values to `DataSetResult`
- No eviction — compacted topics manage their own retention

### JsonRecordMapper

Discovers column schema from the first JSON record. Subsequent records
are mapped using the discovered schema.

- `discover(jsonString)` — parse first record, extract field names and
  infer types (STRING, NUMBER, LABEL)
- `map(jsonString)` — parse record, return `List<String>` in column order
- Nested JSON objects: flatten with dot notation (`address.city`)
- Arrays: serialize as JSON string (not expanded)

### InMemoryFilter

Evaluates `FilterExpression` against `DataSetResult` rows.

- `apply(DataSetResult, FilterOp)` → filtered `DataSetResult`
- Supports: And, Or, Not, StringLeaf, Numeric, DateLeaf
- Unresolved expressions: skip (include row) — matches framework behavior

### Shutdown

`@PreDestroy` on `KafkaDataProvider` stops all consumer threads. Each
consumer's `pollLoop` exits on `running = false` and `interrupt()` wakes
the blocking `poll()`.

## Testing

- **WindowBufferTest** — add/evict timing, capacity cap, concurrent
  read/write, empty buffer snapshot
- **TableBufferTest** — put/upsert, snapshot consistency, concurrent
  access
- **JsonRecordMapperTest** — schema discovery, type inference, nested
  objects, missing fields, malformed JSON
- **InMemoryFilterTest** — each FilterExpression type, And/Or/Not
  composition, empty filter
- **KafkaDataProviderTest** — canHandle routing, query delegation,
  filter push-down, group/sort as remainingOps

No `@QuarkusTest` with real Kafka in the initial implementation. Unit
tests use direct construction (no CDI) with pre-populated buffers.

## Out of scope

- Avro deserialization (needs Schema Registry — separate issue)
- CSV deserialization (rare for Kafka — separate issue)
- Consumer offset management UI
- Exactly-once semantics
- Multi-partition ordering guarantees beyond Kafka's defaults
- Integration with the push module (Kafka → push topic bridging)

## References

- `backend/data/src/main/java/io/casehub/pages/data/DataProvider.java` — SPI interface
- `backend/data/src/main/java/io/casehub/pages/data/DataSetLookup.java` — query input
- `backend/data/src/main/java/io/casehub/pages/data/FilterExpression.java` — filter types
- `backend/data-prometheus/` — reference provider implementation pattern
- `backend/data-sql/` — push-down filtering pattern
- `decisions.md D1-D5` — design decisions
- GitHub #91 — focal issue
- GitHub #95 — parent epic (dashboard platform completion)
