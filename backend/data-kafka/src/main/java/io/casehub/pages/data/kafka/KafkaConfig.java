package io.casehub.pages.data.kafka;

import io.smallrye.config.ConfigMapping;
import io.smallrye.config.WithDefault;

import java.util.Map;

@ConfigMapping(prefix = "casehub.pages.data.kafka")
public interface KafkaConfig {
    @WithDefault("localhost:9092")
    String bootstrapServers();

    Map<String, DatasetConfig> datasets();
}
