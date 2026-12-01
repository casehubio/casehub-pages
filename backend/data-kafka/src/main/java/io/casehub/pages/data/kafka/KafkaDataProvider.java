package io.casehub.pages.data.kafka;

import io.casehub.pages.data.DataProvider;
import io.casehub.pages.data.DataQueryException;
import io.casehub.pages.data.DataSetLookup;
import io.casehub.pages.data.DataSetOp;
import io.casehub.pages.data.DataSetResult;
import io.casehub.pages.data.FilterOp;
import io.casehub.pages.data.QueryResult;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@ApplicationScoped
public class KafkaDataProvider implements DataProvider {

    @Inject
    KafkaConfig config;

    private Map<String, KafkaDatasetConsumer> consumers;

    @PostConstruct
    void init() {
        consumers = new HashMap<>();
        for (var entry : config.datasets().entrySet()) {
            KafkaDatasetConsumer consumer =
                    new KafkaDatasetConsumer(config.bootstrapServers(), entry.getValue());
            consumers.put(entry.getKey(), consumer);
            consumer.start();
        }
    }

    @PreDestroy
    void shutdown() {
        consumers.values().forEach(KafkaDatasetConsumer::stop);
    }

    @Override
    public String type() {
        return "kafka";
    }

    @Override
    public boolean canHandle(String dataSetId) {
        return consumers != null && consumers.containsKey(dataSetId);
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
