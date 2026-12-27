package com.youssef.portfolio.controller;

import com.youssef.portfolio.dto.ContentResponse;
import com.youssef.portfolio.dto.ProjectDto;
import com.youssef.portfolio.service.ContentService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PublicController {

    private final ContentService contentService;

    public PublicController(ContentService contentService) {
        this.contentService = contentService;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of("status", "ok");
    }

    @GetMapping("/content")
    public ContentResponse content() {
        return contentService.getPublicContent();
    }

    @GetMapping("/projects")
    public List<ProjectDto> projects() {
        return contentService.getPublicProjects();
    }

    @GetMapping("/projects/{id}")
    public ProjectDto project(@PathVariable String id) {
        return contentService.getPublicProjects().stream()
                .filter(project -> id.equals(project.id()))
                .findFirst()
                .orElseThrow(() -> com.youssef.portfolio.exception.ApiException.notFound("Project not found"));
    }
}
