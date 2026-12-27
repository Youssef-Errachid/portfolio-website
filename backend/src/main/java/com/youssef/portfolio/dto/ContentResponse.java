package com.youssef.portfolio.dto;

import com.fasterxml.jackson.databind.JsonNode;

import java.time.Instant;
import java.util.List;

public record ContentResponse(
        JsonNode content,
        List<ProjectDto> projects,
        long version,
        Instant updatedAt
) {
}
