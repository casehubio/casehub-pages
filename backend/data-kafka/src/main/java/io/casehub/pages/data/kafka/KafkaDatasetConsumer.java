package io.casehub.pages.data.kafka;

import io.casehub.pages.data.DataSetResult;
import org.apache.kafka.clients.consumer.ConsumerConfig;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.apache.kafka.clients.consumer.ConsumerRecords;
import org.apache.kafka.clients.consumer.KafkaConsumer;
import org.apache.kafka.common.serialization.StringDeserializer;

import java.time.Duration;
import java.util.List;
import java.util.Properties;
import java.util.logging.Level;
import java.util.logging.Logger;

public class KafkaDatasetConsumer {

    private static final Logger LOG = Logger.getLogger(KafkaDatasetConsumer.class.getName());

    private final String bootstrapServers;
    private final DatasetConfig config;
    private final Object buffer;
    private volatile JsonRecordMapper mapper;
    private volatile boolean running;
    private Thread pollThread;

    public KafkaDatasetConsumer(String bootstrapServers, DatasetConfig config) {
        this.bootstrapServers = bootstrapServers;
        this.config = config;
        this.buffer = "table".equals(config.mode())
                ? new TableBuffer()
                : new WindowBuffer(config.windowSeconds(), config.maxRecords());
    }

    public void start() {
        running = true;
        pollThread = new Thread(this::pollLoop, "kafka-" + config.topic());
        pollThread.setDaemon(true);
        pollThread.start();
    }

    public void stop() {
        running = false;
        if (pollThread != null) {
            pollThread.interrupt();
        }
    }

    public DataSetResult snapshot() {
        if (buffer instanceof WindowBuffer wb) return wb.snapshot();
        if (buffer instanceof TableBuffer tb) return tb.snapshot();
        return new DataSetResult(List.of(), List.of());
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

        while (running) {
            try (KafkaConsumer<String, String> consumer = new KafkaConsumer<>(props)) {
                consumer.subscribe(List.of(config.topic()));
                while (running) {
                    ConsumerRecords<String, String> records =
                            consumer.poll(Duration.ofMillis(500));
                    for (ConsumerRecord<String, String> record : records) {
                        addToBuffer(record);
                    }
                }
            } catch (Exception e) {
                if (running) {
                    LOG.log(Level.WARNING,
                            "Kafka consumer for topic " + config.topic() + " failed, retrying",
                            e);
                    try {
                        Thread.sleep(5000);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                        return;
                    }
                }
            }
        }
    }

    private void addToBuffer(ConsumerRecord<String, String> record) {
        if (record.value() == null) return;
        if (mapper == null) {
            mapper = JsonRecordMapper.discover(record.value());
            if (buffer instanceof WindowBuffer wb) wb.setColumns(mapper.columns());
            if (buffer instanceof TableBuffer tb) tb.setColumns(mapper.columns());
        }
        List<String> row = mapper.map(record.value());
        if (buffer instanceof WindowBuffer wb) {
            wb.add(row);
        } else if (buffer instanceof TableBuffer tb) {
            String key = resolveKey(record);
            tb.put(key, row);
        }
    }

    private String resolveKey(ConsumerRecord<String, String> record) {
        if (config.keyField().isPresent()) {
            int idx = mapper.columns().stream()
                    .map(c -> c.id())
                    .toList()
                    .indexOf(config.keyField().get());
            if (idx >= 0) {
                List<String> row = mapper.map(record.value());
                if (idx < row.size() && row.get(idx) != null) {
                    return row.get(idx);
                }
            }
        }
        return record.key() != null ? record.key() : String.valueOf(record.offset());
    }
}
