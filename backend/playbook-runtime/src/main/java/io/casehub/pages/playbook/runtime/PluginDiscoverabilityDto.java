package io.casehub.pages.playbook.runtime;

import java.util.List;
import java.util.Map;

public record PluginDiscoverabilityDto(
    String description,
    List<String> intentPatterns,
    List<String> tags,
    Map<String, Object> inputSchema,
    Map<String, Object> outputSchema
) {}
