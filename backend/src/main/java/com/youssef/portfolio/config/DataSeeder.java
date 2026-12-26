package com.youssef.portfolio.config;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.youssef.portfolio.model.AdminUser;
import com.youssef.portfolio.repository.AdminUserRepository;
import com.youssef.portfolio.service.ContentService;
import com.youssef.portfolio.dto.ProjectDto;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.InputStream;
import java.util.Arrays;
import java.util.List;

/**
 * First-run seed:
 *  - creates the admin user from env config only when the table is empty;
 *  - seeds the site content only when no site_content row exists;
 *  - seeds manual projects only when the projects table is empty.
 * Restarting never overwrites saved edits.
 */
@Component
public class DataSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final AdminUserRepository adminUserRepository;
    private final ContentService contentService;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper objectMapper;
    private final String adminUsername;
    private final String adminPassword;
    private final String jwtSecret;

    public DataSeeder(AdminUserRepository adminUserRepository,
                      ContentService contentService,
                      PasswordEncoder passwordEncoder,
                      ObjectMapper objectMapper,
                      @Value("${app.admin.username}") String adminUsername,
                      @Value("${app.admin.password}") String adminPassword,
                      @Value("${app.jwt.secret}") String jwtSecret) {
        this.adminUserRepository = adminUserRepository;
        this.contentService = contentService;
        this.passwordEncoder = passwordEncoder;
        this.objectMapper = objectMapper;
        this.adminUsername = adminUsername;
        this.adminPassword = adminPassword;
        this.jwtSecret = jwtSecret;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws Exception {
        if (adminUserRepository.count() == 0) {
            AdminUser admin = new AdminUser(adminUsername, passwordEncoder.encode(adminPassword), "Youssef");
            adminUserRepository.save(admin);
            log.info("Seeded initial admin user '{}'. Change ADMIN_PASSWORD in production.", adminUsername);
            if ("admin123".equals(adminPassword)) {
                log.warn("Using default ADMIN_PASSWORD 'admin123'. Set ADMIN_PASSWORD before deploying.");
            }
        }
        if (jwtSecret.contains("dev-only-change-this")) {
            log.warn("Using default JWT_SECRET. Set a strong JWT_SECRET before deploying.");
        }

        try (InputStream in = new ClassPathResource("seed/portfolio-seed.json").getInputStream()) {
            JsonNode seed = objectMapper.readTree(in);
            JsonNode content = seed.get("content");
            List<ProjectDto> projects = seed.has("projects") && seed.get("projects").isArray()
                    ? Arrays.asList(objectMapper.treeToValue(seed.get("projects"), ProjectDto[].class))
                    : List.of();
            var seeded = contentService.seedIfEmpty(content, projects);
            if (seeded != null) {
                log.info("Seeded initial site content and {} manual projects.", projects.size());
            }
        }
    }
}
