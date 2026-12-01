package io.casehub.pages.data.kafka;

import io.smallrye.config.WithDefault;

import java.util.Optional;

public interface DatasetConfig {
    String topic();

    @WithDefault("pages-consumer")
    String groupId();

    @WithDefault("window")
    String mode();

    @WithDefault("300")
    int windowSeconds();

    @WithDefault("10000")
    int maxRecords();

    @WithDefault("json")
    String format();

    Optional<String> keyField();
}
