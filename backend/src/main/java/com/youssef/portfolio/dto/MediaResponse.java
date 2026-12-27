package com.youssef.portfolio.dto;

public record MediaResponse(
        Long id,
        String url,
        String filename,
        String originalName,
        String contentType,
        long size,
        String createdAt
) {
}
