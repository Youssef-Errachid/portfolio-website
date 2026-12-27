package com.youssef.portfolio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.util.List;

/**
 * Wire format intentionally matches the existing manual project shape
 * (id, cat, img, alt, github, demo, title, desc, tech, overview, features,
 * challenges, screenshots) plus CMS metadata (featured, published, order).
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public record ProjectDto(
        String id,
        String title,
        String cat,
        String img,
        String alt,
        String github,
        String demo,
        String desc,
        String overview,
        List<String> tech,
        List<String> features,
        String challenges,
        List<String> screenshots,
        Boolean featured,
        Boolean published,
        Integer order
) {
}
