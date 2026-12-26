package com.youssef.portfolio.service;

import com.youssef.portfolio.dto.ProjectDto;
import com.youssef.portfolio.exception.ApiException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Pattern;

@Service
public class ProjectValidator {

    private static final int MAX_TEXT = 50_000;
    private static final Pattern PROJECT_ID = Pattern.compile("^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$");

    /**
     * Validates the project payload and returns a sanitized copy.
     * Category must be one of the configured project filters.
     */
    public ProjectDto validate(ProjectDto input, Set<String> allowedCategories) {
        if (input == null) {
            throw ApiException.badRequest("Project payload is required");
        }
        String id = trim(input.id());
        if (!id.isEmpty() && !PROJECT_ID.matcher(id).matches()) {
            throw ApiException.badRequest(
                    "Project id may only contain letters, digits, hyphens and underscores (max 64 characters)");
        }
        String title = required(input.title(), "Project title", 200);
        String cat = required(input.cat(), "Project category", 50);
        if (allowedCategories != null && !allowedCategories.isEmpty() && !allowedCategories.contains(cat)) {
            throw ApiException.badRequest("Unknown project category: " + cat);
        }
        String desc = required(input.desc(), "Project short description", 2000);
        String overview = optional(input.overview(), "Project overview", MAX_TEXT);
        String challenges = optional(input.challenges(), "Project challenges", MAX_TEXT);
        String img = optional(input.img(), "Project image", 500);
        String alt = optional(input.alt(), "Project image alt text", 300);
        String github = optional(input.github(), "GitHub URL", 500);
        String demo = optional(input.demo(), "Live demo URL", 500);

        ContentValidator.validateImageUrlField(img, "Project image");
        ContentValidator.validateWebUrlField(github, "GitHub URL");
        ContentValidator.validateWebUrlField(demo, "Live demo URL");

        List<String> tech = stringList(input.tech(), "Project technologies", 50, 80);
        List<String> features = stringList(input.features(), "Project features", 40, 1000);
        List<String> screenshots = stringList(input.screenshots(), "Project screenshots", 40, 500);
        for (String screenshot : screenshots) {
            ContentValidator.validateImageUrlField(screenshot, "Project screenshot");
        }

        return new ProjectDto(
                id.isEmpty() ? null : id,
                title,
                cat,
                img,
                alt,
                github,
                demo,
                desc,
                overview,
                tech,
                features,
                challenges,
                screenshots,
                input.featured() != null && input.featured(),
                input.published() == null || input.published(),
                input.order()
        );
    }

    public static Set<String> categoriesFromContent(com.fasterxml.jackson.databind.JsonNode content) {
        Set<String> categories = new LinkedHashSet<>();
        if (content != null && content.has("projectFilters") && content.get("projectFilters").isArray()) {
            for (com.fasterxml.jackson.databind.JsonNode filter : content.get("projectFilters")) {
                if (filter.isObject() && filter.has("value") && filter.get("value").isTextual()
                        && !"all".equals(filter.get("value").asText())) {
                    categories.add(filter.get("value").asText().trim());
                }
            }
        }
        return categories;
    }

    public static void validateUniqueIds(List<ProjectDto> projects) {
        Set<String> ids = new HashSet<>();
        for (ProjectDto project : projects) {
            if (project.id() != null && !project.id().isBlank() && !ids.add(project.id())) {
                throw ApiException.badRequest("Duplicate project id: " + project.id());
            }
        }
    }

    private static String required(String value, String label, int max) {
        String text = trim(value);
        if (text.isEmpty()) {
            throw ApiException.badRequest(label + " is required");
        }
        if (text.length() > max) {
            throw ApiException.badRequest(label + " must be at most " + max + " characters");
        }
        return text;
    }

    private static String optional(String value, String label, int max) {
        String text = trim(value);
        if (text.length() > max) {
            throw ApiException.badRequest(label + " must be at most " + max + " characters");
        }
        return text;
    }

    private static List<String> stringList(List<String> values, String label, int maxItems, int maxLength) {
        if (values == null) {
            return new ArrayList<>();
        }
        if (values.size() > maxItems) {
            throw ApiException.badRequest(label + " has too many items");
        }
        List<String> result = new ArrayList<>();
        for (String value : values) {
            String text = trim(value);
            if (text.isEmpty()) {
                continue;
            }
            if (text.length() > maxLength) {
                throw ApiException.badRequest(label + " item is too long");
            }
            result.add(text);
        }
        return result;
    }

    private static String trim(String value) {
        return value == null ? "" : value.trim();
    }
}
