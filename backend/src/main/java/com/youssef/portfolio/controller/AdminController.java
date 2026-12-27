package com.youssef.portfolio.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.youssef.portfolio.dto.ContentResponse;
import com.youssef.portfolio.dto.MediaResponse;
import com.youssef.portfolio.dto.PortfolioSaveRequest;
import com.youssef.portfolio.dto.ProjectDto;
import com.youssef.portfolio.dto.ProjectReorderRequest;
import com.youssef.portfolio.exception.ApiException;
import com.youssef.portfolio.service.ContentService;
import com.youssef.portfolio.service.MediaService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ContentService contentService;
    private final MediaService mediaService;

    public AdminController(ContentService contentService, MediaService mediaService) {
        this.contentService = contentService;
        this.mediaService = mediaService;
    }

    @GetMapping("/content")
    public ContentResponse getContent() {
        return contentService.getAdminContent();
    }

    @PutMapping("/content")
    public ContentResponse saveContent(@RequestBody ContentSaveRequest request, Authentication authentication) {
        if (request == null) {
            throw ApiException.badRequest("Request body is required");
        }
        return contentService.saveContent(request.content(), request.version(), authentication.getName());
    }

    @PutMapping("/portfolio")
    public ContentResponse savePortfolio(@RequestBody PortfolioSaveRequest request, Authentication authentication) {
        return contentService.savePortfolio(request, authentication.getName());
    }

    @GetMapping("/projects")
    public List<ProjectDto> listProjects() {
        return contentService.getAdminProjects();
    }

    @PostMapping("/projects")
    public ProjectDto createProject(@RequestBody ProjectDto project, Authentication authentication) {
        return contentService.createProject(project, authentication.getName());
    }

    @PutMapping("/projects/reorder")
    public List<ProjectDto> reorderProjects(@RequestBody ProjectReorderRequest request) {
        if (request == null) {
            throw ApiException.badRequest("Request body is required");
        }
        return contentService.reorderProjects(request.ids());
    }

    @PutMapping("/projects/{id}")
    public ProjectDto updateProject(@PathVariable String id, @RequestBody ProjectDto project) {
        return contentService.updateProject(id, project);
    }

    @DeleteMapping("/projects/{id}")
    public Map<String, Object> deleteProject(@PathVariable String id) {
        contentService.deleteProject(id);
        return Map.of("deleted", true, "id", id);
    }

    @PostMapping("/uploads")
    public MediaResponse upload(@RequestParam("file") MultipartFile file) {
        return mediaService.uploadImage(file);
    }

    public record ContentSaveRequest(JsonNode content, Long version) {
    }
}
