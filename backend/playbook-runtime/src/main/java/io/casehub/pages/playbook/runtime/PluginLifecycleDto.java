package io.casehub.pages.playbook.runtime;

public record PluginLifecycleDto(String status, PluginIdentityDto supersededBy) {}
