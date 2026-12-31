package io.casehub.pages.playbook.runtime;

import java.util.List;

public record PluginCapabilitiesDto(List<CapabilityDto> provides, List<CapabilityDto> requires) {}
