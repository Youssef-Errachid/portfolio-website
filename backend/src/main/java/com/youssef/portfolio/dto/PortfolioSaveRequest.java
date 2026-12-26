package com.youssef.portfolio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.databind.JsonNode;

import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public record PortfolioSaveRequest(
        JsonNode content,
        Long version,
        List<ProjectDto> projects
) {
}
