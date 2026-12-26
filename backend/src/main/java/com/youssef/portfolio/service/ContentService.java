package com.youssef.portfolio.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.youssef.portfolio.dto.ContentResponse;
import com.youssef.portfolio.dto.PortfolioSaveRequest;
import com.youssef.portfolio.dto.ProjectDto;
import com.youssef.portfolio.exception.ApiException;
import com.youssef.portfolio.model.Project;
import com.youssef.portfolio.model.SiteContent;
import com.youssef.portfolio.repository.ProjectRepository;
import com.youssef.portfolio.repository.SiteContentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@Service
public class ContentService {

    private final SiteContentRepository siteContentRepository;
    private final ProjectRepository projectRepository;
    private final ContentValidator contentValidator;
    private final ProjectValidator projectValidator;
    private final ObjectMapper objectMapper;

    public ContentService(SiteContentRepository siteContentRepository,
                          ProjectRepository projectRepository,
                          ContentValidator contentValidator,
                          ProjectValidator projectValidator,
                          ObjectMapper objectMapper) {
        this.siteContentRepository = siteContentRepository;
        this.projectRepository = projectRepository;
        this.contentValidator = contentValidator;
        this.projectValidator = projectValidator;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public ContentResponse getPublicContent() {
        SiteContent entity = requireContent();
        List<ProjectDto> published = projectRepository.findByPublishedTrueOrderByDisplayOrderAscCreatedAtAsc()
                .stream().map(ContentService::toDto).toList();
        return toResponse(entity, published);
    }

    @Transactional(readOnly = true)
    public ContentResponse getAdminContent() {
        SiteContent entity = requireContent();
        List<ProjectDto> all = projectRepository.findAllByOrderByDisplayOrderAscCreatedAtAsc()
                .stream().map(ContentService::toDto).toList();
        return toResponse(entity, all);
    }

    @Transactional(readOnly = true)
    public List<ProjectDto> getPublicProjects() {
        return projectRepository.findByPublishedTrueOrderByDisplayOrderAscCreatedAtAsc()
                .stream().map(ContentService::toDto).toList();
    }

    @Transactional(readOnly = true)
    public List<ProjectDto> getAdminProjects() {
        return projectRepository.findAllByOrderByDisplayOrderAscCreatedAtAsc()
                .stream().map(ContentService::toDto).toList();
    }

    /**
     * Atomic save of the whole editable content document plus the full project list.
     * Version check prevents clobbering concurrent admin edits.
     */
    @Transactional
    public ContentResponse savePortfolio(PortfolioSaveRequest request, String username) {
        if (request == null) {
            throw ApiException.badRequest("Request body is required");
        }
        SiteContent entity = requireContent();
        checkVersion(entity, request.version());

        ObjectNode content = validateAndNormalizeContent(request.content());
        entity.setContentJson(writeJson(content));
        entity.setUpdatedAt(Instant.now());
        entity.setUpdatedBy(username);
        siteContentRepository.saveAndFlush(entity);

        Set<String> allowedCategories = ProjectValidator.categoriesFromContent(content);
        if (request.projects() != null) {
            saveProjectList(request.projects(), allowedCategories);
        }

        List<ProjectDto> all = projectRepository.findAllByOrderByDisplayOrderAscCreatedAtAsc()
                .stream().map(ContentService::toDto).toList();
        return toResponse(entity, all);
    }

    @Transactional
    public ContentResponse saveContent(JsonNode content, Long version, String username) {
        SiteContent entity = requireContent();
        checkVersion(entity, version);
        ObjectNode normalized = validateAndNormalizeContent(content);
        entity.setContentJson(writeJson(normalized));
        entity.setUpdatedAt(Instant.now());
        entity.setUpdatedBy(username);
        siteContentRepository.saveAndFlush(entity);
        List<ProjectDto> all = projectRepository.findAllByOrderByDisplayOrderAscCreatedAtAsc()
                .stream().map(ContentService::toDto).toList();
        return toResponse(entity, all);
    }

    @Transactional
    public ProjectDto createProject(ProjectDto input, String username) {
        ObjectNode content = readContent(requireContent());
        Set<String> allowedCategories = ProjectValidator.categoriesFromContent(content);
        ProjectDto clean = projectValidator.validate(input, allowedCategories);
        Project entity = new Project();
        String id = clean.id();
        if (id == null) {
            id = UUID.randomUUID().toString();
        } else if (projectRepository.existsById(id)) {
            throw ApiException.conflict("A project with this id already exists");
        }
        applyDto(entity, clean, id);
        if (clean.order() == null) {
            entity.setDisplayOrder(nextProjectOrder());
        }
        Instant now = Instant.now();
        entity.setCreatedAt(now);
        entity.setUpdatedAt(now);
        projectRepository.save(entity);
        return toDto(entity);
    }

    @Transactional
    public ProjectDto updateProject(String id, ProjectDto input) {
        Project entity = projectRepository.findById(id)
                .orElseThrow(() -> ApiException.notFound("Project not found"));
        ObjectNode content = readContent(requireContent());
        Set<String> allowedCategories = ProjectValidator.categoriesFromContent(content);
        ProjectDto clean = projectValidator.validate(input, allowedCategories);
        applyDto(entity, clean, id);
        if (clean.order() != null) {
            entity.setDisplayOrder(clean.order());
        }
        entity.setUpdatedAt(Instant.now());
        projectRepository.save(entity);
        return toDto(entity);
    }

    @Transactional
    public void deleteProject(String id) {
        Project entity = projectRepository.findById(id)
                .orElseThrow(() -> ApiException.notFound("Project not found"));
        projectRepository.delete(entity);
        projectRepository.flush();
        renumberProjects();
    }

    @Transactional
    public List<ProjectDto> reorderProjects(List<String> ids) {
        if (ids == null) {
            throw ApiException.badRequest("Project ids are required");
        }
        List<Project> existing = projectRepository.findAll();
        Set<String> existingIds = new HashSet<>();
        for (Project project : existing) {
            existingIds.add(project.getId());
        }
        if (new LinkedHashSet<>(ids).size() != ids.size() || !existingIds.equals(new HashSet<>(ids))) {
            throw ApiException.badRequest("Reorder list must contain every existing project exactly once");
        }
        Map<String, Project> byId = new HashMap<>();
        for (Project project : existing) {
            byId.put(project.getId(), project);
        }
        Instant now = Instant.now();
        for (int i = 0; i < ids.size(); i++) {
            Project project = byId.get(ids.get(i));
            project.setDisplayOrder(i);
            project.setUpdatedAt(now);
        }
        projectRepository.saveAll(existing);
        return projectRepository.findAllByOrderByDisplayOrderAscCreatedAtAsc()
                .stream().map(ContentService::toDto).toList();
    }

    @Transactional
    public SiteContent seedIfEmpty(JsonNode content, List<ProjectDto> projects) {
        if (siteContentRepository.existsById(SiteContent.SINGLETON_ID)) {
            return null;
        }
        ObjectNode normalized = validateAndNormalizeContent(content);
        SiteContent entity = new SiteContent();
        entity.setId(SiteContent.SINGLETON_ID);
        entity.setContentJson(writeJson(normalized));
        entity.setUpdatedAt(Instant.now());
        entity.setUpdatedBy("seed");
        siteContentRepository.save(entity);

        Set<String> allowedCategories = ProjectValidator.categoriesFromContent(normalized);
        if (projects != null && projectRepository.count() == 0) {
            List<ProjectDto> validated = new ArrayList<>();
            for (ProjectDto project : projects) {
                validated.add(projectValidator.validate(project, allowedCategories));
            }
            ProjectValidator.validateUniqueIds(validated);
            int index = 0;
            for (ProjectDto dto : validated) {
                Project project = new Project();
                String id = dto.id() == null || dto.id().isBlank()
                        ? UUID.randomUUID().toString()
                        : dto.id();
                applyDto(project, dto, id);
                project.setDisplayOrder(dto.order() == null ? index : dto.order());
                Instant now = Instant.now();
                project.setCreatedAt(now);
                project.setUpdatedAt(now);
                projectRepository.save(project);
                index++;
            }
        }
        siteContentRepository.flush();
        projectRepository.flush();
        return entity;
    }

    // ── Internals ────────────────────────────────────────────────────

    private void saveProjectList(List<ProjectDto> projects, Set<String> allowedCategories) {
        List<ProjectDto> validated = new ArrayList<>();
        for (ProjectDto project : projects) {
            validated.add(projectValidator.validate(project, allowedCategories));
        }
        ProjectValidator.validateUniqueIds(validated);

        Map<String, Project> existing = new HashMap<>();
        for (Project project : projectRepository.findAll()) {
            existing.put(project.getId(), project);
        }
        Set<String> keptIds = new HashSet<>();
        Instant now = Instant.now();

        for (int i = 0; i < validated.size(); i++) {
            ProjectDto dto = validated.get(i);
            String id = dto.id() == null || dto.id().isBlank()
                    ? UUID.randomUUID().toString()
                    : dto.id();
            keptIds.add(id);
            Project entity = existing.get(id);
            boolean isNew = entity == null;
            if (isNew) {
                entity = new Project();
                entity.setId(id);
                entity.setCreatedAt(now);
            }
            applyDto(entity, dto, id);
            entity.setDisplayOrder(dto.order() == null ? i : dto.order());
            entity.setUpdatedAt(now);
            projectRepository.save(entity);
        }
        for (Project project : existing.values()) {
            if (!keptIds.contains(project.getId())) {
                projectRepository.delete(project);
            }
        }
        projectRepository.flush();
    }

    private void applyDto(Project project, ProjectDto dto, String id) {
        project.setId(id);
        project.setTitle(dto.title());
        project.setCategory(dto.cat());
        project.setImageUrl(dto.img());
        project.setImageAlt(dto.alt());
        project.setGithubUrl(dto.github());
        project.setDemoUrl(dto.demo());
        project.setShortDescription(dto.desc());
        project.setOverview(dto.overview());
        project.setTechJson(writeJson(dto.tech() == null ? List.of() : dto.tech()));
        project.setFeaturesJson(writeJson(dto.features() == null ? List.of() : dto.features()));
        project.setChallenges(dto.challenges());
        project.setScreenshotsJson(writeJson(dto.screenshots() == null ? List.of() : dto.screenshots()));
        project.setFeatured(dto.featured() != null && dto.featured());
        project.setPublished(dto.published() == null || dto.published());
    }

    private int nextProjectOrder() {
        int max = -1;
        for (Project project : projectRepository.findAll()) {
            max = Math.max(max, project.getDisplayOrder());
        }
        return max + 1;
    }

    private void renumberProjects() {
        List<Project> projects = new ArrayList<>(projectRepository.findAll());
        projects.sort(Comparator.comparingInt(Project::getDisplayOrder)
                .thenComparing(p -> p.getCreatedAt() == null ? Instant.EPOCH : p.getCreatedAt()));
        Instant now = Instant.now();
        for (int i = 0; i < projects.size(); i++) {
            if (projects.get(i).getDisplayOrder() != i) {
                projects.get(i).setDisplayOrder(i);
                projects.get(i).setUpdatedAt(now);
            }
        }
        projectRepository.saveAll(projects);
    }

    private ObjectNode validateAndNormalizeContent(JsonNode content) {
        contentValidator.validate(content);
        try {
            ObjectNode copy = (ObjectNode) objectMapper.readTree(writeJson(content));
            return copy;
        } catch (JsonProcessingException e) {
            throw ApiException.badRequest("Content is not valid JSON");
        }
    }

    private void checkVersion(SiteContent entity, Long requestedVersion) {
        if (requestedVersion != null && entity.getVersion() != null
                && !requestedVersion.equals(entity.getVersion())) {
            throw ApiException.conflict("Content was updated elsewhere. Reload before saving.");
        }
    }

    private SiteContent requireContent() {
        return siteContentRepository.findById(SiteContent.SINGLETON_ID)
                .orElseThrow(() -> ApiException.internal("Portfolio content has not been seeded"));
    }

    private ObjectNode readContent(SiteContent entity) {
        try {
            JsonNode node = objectMapper.readTree(entity.getContentJson());
            if (node instanceof ObjectNode objectNode) {
                return objectNode;
            }
            throw ApiException.internal("Stored content is not a JSON object");
        } catch (JsonProcessingException e) {
            throw ApiException.internal("Stored content is corrupted");
        }
    }

    private String writeJson(Object value) {
        try {
            return objectMapper.writeValueAsString(value);
        } catch (JsonProcessingException e) {
            throw ApiException.internal("Could not serialize JSON");
        }
    }

    private ContentResponse toResponse(SiteContent entity, List<ProjectDto> projects) {
        try {
            JsonNode content = objectMapper.readTree(entity.getContentJson());
            return new ContentResponse(
                    content,
                    projects,
                    entity.getVersion() == null ? 0L : entity.getVersion(),
                    entity.getUpdatedAt()
            );
        } catch (JsonProcessingException e) {
            throw ApiException.internal("Stored content is corrupted");
        }
    }

    static ProjectDto toDto(Project project) {
        ObjectMapper mapper = new ObjectMapper();
        return new ProjectDto(
                project.getId(),
                project.getTitle(),
                project.getCategory(),
                project.getImageUrl(),
                project.getImageAlt(),
                project.getGithubUrl(),
                project.getDemoUrl(),
                project.getShortDescription(),
                project.getOverview(),
                readStringList(mapper, project.getTechJson()),
                readStringList(mapper, project.getFeaturesJson()),
                project.getChallenges(),
                readStringList(mapper, project.getScreenshotsJson()),
                project.isFeatured(),
                project.isPublished(),
                project.getDisplayOrder()
        );
    }

    private static List<String> readStringList(ObjectMapper mapper, String json) {
        if (json == null || json.isBlank()) {
            return List.of();
        }
        try {
            JsonNode node = mapper.readTree(json);
            if (!node.isArray()) {
                return List.of();
            }
            List<String> result = new ArrayList<>();
            for (JsonNode item : node) {
                if (item.isTextual()) {
                    result.add(item.asText());
                }
            }
            return result;
        } catch (JsonProcessingException e) {
            return List.of();
        }
    }
}
