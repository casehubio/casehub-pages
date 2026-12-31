package io.casehub.pages.playbook.runtime;

public record PluginManifestDto(
    PluginIdentityDto identity,
    PluginCapabilitiesDto capabilities,
    PluginDiscoverabilityDto discoverability,
    PluginContentDto content,
    PluginLifecycleDto lifecycle
) {}
