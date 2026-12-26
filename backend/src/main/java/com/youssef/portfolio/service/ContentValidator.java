package com.youssef.portfolio.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.youssef.portfolio.exception.ApiException;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.util.HashSet;
import java.util.Iterator;
import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;

/**
 * Server-side validation for the editable content document.
 * The browser editor is convenience only: every save is validated here.
 */
@Service
public class ContentValidator {

    private static final Set<String> ALLOWED_SECTIONS = Set.of(
            "site", "navigation", "hero", "about", "experience", "skills",
            "projects", "projectFilters", "profiles", "network", "courses",
            "contact", "footer"
    );
    private static final Set<String> FORBIDDEN_KEYS = Set.of("__proto__", "prototype", "constructor");
    private static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    private static final Pattern FILTER_VALUE = Pattern.compile("^[a-z0-9]+(?:-[a-z0-9]+)*$");
    private static final Pattern CARD_ID = Pattern.compile("^[a-z0-9]+(?:-[a-z0-9]+)*$");
    private static final int MAX_CONTENT_CHARS = 1_500_000;
    private static final int MAX_GENERIC_STRING = 20_000;
    private static final int MAX_NODES = 8_000;
    private static final int MAX_DEPTH = 10;

    public void validate(JsonNode content) {
        if (content == null || !content.isObject()) {
            throw ApiException.badRequest("Content must be a JSON object");
        }
        if (content.toString().length() > MAX_CONTENT_CHARS) {
            throw ApiException.badRequest("Content is too large");
        }
        validateGeneric(content, "content", 0, new int[]{0});

        Iterator<String> rootFields = content.fieldNames();
        while (rootFields.hasNext()) {
            String field = rootFields.next();
            if (!ALLOWED_SECTIONS.contains(field)) {
                throw ApiException.badRequest("Unknown content section: " + field);
            }
        }
        for (String section : ALLOWED_SECTIONS) {
            if ("navigation".equals(section) || "projectFilters".equals(section)) {
                continue;
            }
            requireObject(content, section, "content");
        }

        validateSite(obj(content, "site", "content"));
        validateNavigation(arr(content, "navigation", "content"));
        validateHero(obj(content, "hero", "content"));
        validateAbout(obj(content, "about", "content"));
        validateExperience(obj(content, "experience", "content"));
        validateSkills(obj(content, "skills", "content"));
        validateProjectsHeading(obj(content, "projects", "content"));
        validateFilters(arr(content, "projectFilters", "content"));
        validateProfiles(obj(content, "profiles", "content"));
        validateNetwork(obj(content, "network", "content"));
        validateCourses(obj(content, "courses", "content"));
        validateContact(obj(content, "contact", "content"));
        validateFooter(obj(content, "footer", "content"));
    }

    // ── Site / navigation ────────────────────────────────────────────

    private void validateSite(JsonNode site) {
        String p = "site";
        requireText(site, "name", p, 120);
        requireText(site, "role", p, 200);
        requireText(site, "location", p, 120);
        String email = requireText(site, "email", p, 254);
        if (!EMAIL.matcher(email).matches()) {
            throw ApiException.badRequest("site.email must be a valid email address");
        }
        requireText(site, "phone", p, 60);
        requireText(site, "phoneDisplay", p, 60);
        requireUrl(site, "whatsapp", p, false, false);
        requireUrl(site, "resumeUrl", p, true, false);
        requireText(site, "status", p, 80);
        requireText(site, "headerSubtitle", p, 120);
        requireText(site, "headerResumeLabel", p, 80);

        JsonNode links = requireObject(site, "links", p);
        requireText(links, "github", p + ".links", 500);
        requireText(links, "linkedin", p + ".links", 500);
        requireText(links, "dockerhub", p + ".links", 500);
        Iterator<Map.Entry<String, JsonNode>> fields = links.fields();
        while (fields.hasNext()) {
            Map.Entry<String, JsonNode> entry = fields.next();
            if (!entry.getValue().isTextual()) {
                throw ApiException.badRequest(p + ".links." + entry.getKey() + " must be text");
            }
            String value = entry.getValue().asText().trim();
            if (value.isEmpty()) {
                continue;
            }
            if (!isSafeUrl(value, false, false, false)) {
                throw ApiException.badRequest(p + ".links." + entry.getKey() + " must be an http(s) URL");
            }
            if (value.length() > 500) {
                throw ApiException.badRequest(p + ".links." + entry.getKey() + " is too long");
            }
        }
    }

    private void validateNavigation(JsonNode navigation) {
        if (!navigation.isArray() || navigation.isEmpty() || navigation.size() > 12) {
            throw ApiException.badRequest("navigation must be an array of 1–12 items");
        }
        Set<String> hrefs = new HashSet<>();
        for (int i = 0; i < navigation.size(); i++) {
            String path = "navigation[" + i + "]";
            JsonNode item = navigation.get(i);
            if (!item.isObject()) {
                throw ApiException.badRequest(path + " must be an object");
            }
            String href = requireText(item, "href", path, 300);
            if (!isSafeUrl(href, true, false, true)) {
                throw ApiException.badRequest(path + ".href is not a valid in-page or http(s) link");
            }
            if (!hrefs.add(href)) {
                throw ApiException.badRequest("Duplicate navigation link: " + href);
            }
            requireText(item, "label", path, 60);
            if (item.has("footerLabel") && !item.get("footerLabel").isNull()) {
                requireText(item, "footerLabel", path, 60);
            }
        }
    }

    // ── Hero / about / experience / skills ───────────────────────────

    private void validateHero(JsonNode hero) {
        String p = "hero";
        requireText(hero, "eyebrow", p, 160);
        requireText(hero, "title", p, 200);
        requireStringArray(hero, "subtitlePhrases", p, 1, 10, 240);
        requireText(hero, "descriptionFull", p, 4000);
        requireText(hero, "descriptionShort", p, 2000);
        requireStringArray(hero, "techChips", p, 0, 30, 60);
        JsonNode cta = requireObject(hero, "cta", p);
        requireText(cta, "workDesktop", p + ".cta", 100);
        requireText(cta, "workMobile", p + ".cta", 100);
        requireText(cta, "contact", p + ".cta", 100);
        requireText(cta, "cv", p + ".cta", 100);
        JsonNode image = requireObject(hero, "image", p);
        requireUrl(image, "src", p + ".image", true, false);
        optionalText(image, "alt", p + ".image", 300);
    }

    private void validateAbout(JsonNode about) {
        String p = "about";
        requireText(about, "heading", p, 160);
        requireStringArray(about, "paragraphs", p, 1, 20, 6000);
        requireStringArray(about, "principles", p, 0, 20, 200);
        JsonNode stats = arr(about, "stats", p);
        if (stats.size() > 12) {
            throw ApiException.badRequest(p + ".stats has too many items");
        }
        for (int i = 0; i < stats.size(); i++) {
            JsonNode stat = stats.get(i);
            if (!stat.isObject()) {
                throw ApiException.badRequest(p + ".stats[" + i + "] must be an object");
            }
            requireText(stat, "value", p + ".stats[" + i + "]", 50);
            requireText(stat, "label", p + ".stats[" + i + "]", 200);
        }
    }

    private void validateExperience(JsonNode experience) {
        String p = "experience";
        requireText(experience, "heading", p, 160);
        JsonNode items = arr(experience, "items", p);
        if (items.size() > 50) {
            throw ApiException.badRequest(p + ".items has too many items");
        }
        for (int i = 0; i < items.size(); i++) {
            String ip = p + ".items[" + i + "]";
            JsonNode item = items.get(i);
            if (!item.isObject()) {
                throw ApiException.badRequest(ip + " must be an object");
            }
            optionalText(item, "id", ip, 64);
            optionalText(item, "icon", ip, 100);
            requireText(item, "date", ip, 120);
            requireText(item, "title", ip, 200);
            requireText(item, "org", ip, 300);
            requireText(item, "desc", ip, 6000);
            requireStringArray(item, "tags", ip, 0, 40, 80);
            if (item.has("current") && !item.get("current").isBoolean()) {
                throw ApiException.badRequest(ip + ".current must be boolean");
            }
        }
    }

    private void validateSkills(JsonNode skills) {
        String p = "skills";
        requireText(skills, "heading", p, 160);
        requireText(skills, "subtitle", p, 1000);
        JsonNode cards = arr(skills, "cards", p);
        if (cards.size() > 20) {
            throw ApiException.badRequest(p + ".cards has too many items");
        }
        for (int i = 0; i < cards.size(); i++) {
            String cp = p + ".cards[" + i + "]";
            JsonNode card = cards.get(i);
            if (!card.isObject()) {
                throw ApiException.badRequest(cp + " must be an object");
            }
            String id = requireText(card, "id", cp, 50);
            if (!CARD_ID.matcher(id).matches()) {
                throw ApiException.badRequest(cp + ".id may only contain lowercase letters, digits and hyphens");
            }
            requireText(card, "title", cp, 100);
            requireText(card, "description", cp, 1000);
            requireStringArray(card, "chips", cp, 0, 50, 80);
        }
    }

    private void validateProjectsHeading(JsonNode projects) {
        requireText(projects, "heading", "projects", 160);
    }

    private void validateFilters(JsonNode filters) {
        if (!filters.isArray() || filters.isEmpty() || filters.size() > 20) {
            throw ApiException.badRequest("projectFilters must be an array of 1–20 filters");
        }
        Set<String> values = new HashSet<>();
        boolean hasAll = false;
        for (int i = 0; i < filters.size(); i++) {
            String p = "projectFilters[" + i + "]";
            JsonNode filter = filters.get(i);
            if (!filter.isObject()) {
                throw ApiException.badRequest(p + " must be an object");
            }
            requireText(filter, "label", p, 80);
            String value = requireText(filter, "value", p, 50);
            if (!FILTER_VALUE.matcher(value).matches()) {
                throw ApiException.badRequest(p + ".value may only contain lowercase letters, digits and hyphens");
            }
            if (!values.add(value)) {
                throw ApiException.badRequest("Duplicate project filter value: " + value);
            }
            if ("all".equals(value)) {
                hasAll = true;
            }
        }
        if (!hasAll) {
            throw ApiException.badRequest("projectFilters must include the \"all\" filter");
        }
    }

    private void validateProfiles(JsonNode profiles) {
        requireText(profiles, "heading", "profiles", 160);
    }

    // ── Network / courses ────────────────────────────────────────────

    private void validateNetwork(JsonNode network) {
        String p = "network";
        requireText(network, "heading", p, 160);
        optionalText(network, "intro", p, 3000);
        JsonNode developers = arr(network, "developers", p);
        if (developers.size() > 100) {
            throw ApiException.badRequest(p + ".developers has too many items");
        }
        for (int i = 0; i < developers.size(); i++) {
            String dp = p + ".developers[" + i + "]";
            JsonNode dev = developers.get(i);
            if (!dev.isObject()) {
                throw ApiException.badRequest(dp + " must be an object");
            }
            requireText(dev, "id", dp, 80);
            requireText(dev, "name", dp, 140);
            requireText(dev, "role", dp, 160);
            requireText(dev, "bio", dp, 2000);
            if (dev.has("currentlyBuilding")) {
                requireStringArray(dev, "currentlyBuilding", dp, 0, 30, 200);
            }
            if (dev.has("skills")) {
                requireStringArray(dev, "skills", dp, 0, 60, 80);
            }
            optionalText(dev, "school", dp, 200);
            if (dev.has("sharedSchool") && !dev.get("sharedSchool").isBoolean()) {
                throw ApiException.badRequest(dp + ".sharedSchool must be boolean");
            }
            for (String urlField : new String[]{"portfolioUrl", "github", "linkedin"}) {
                optionalUrl(dev, urlField, dp, false);
            }
            if (dev.has("details") && !dev.get("details").isNull() && !dev.get("details").isObject()) {
                throw ApiException.badRequest(dp + ".details must be an object");
            }
        }
    }

    private void validateCourses(JsonNode courses) {
        String p = "courses";
        requireText(courses, "platform", p, 160);
        requireUrl(courses, "platformUrl", p, false, false);
        optionalText(courses, "updatedAt", p, 40);
        JsonNode groups = arr(courses, "completedGroups", p);
        if (groups.size() > 50) {
            throw ApiException.badRequest(p + ".completedGroups has too many items");
        }
        for (int i = 0; i < groups.size(); i++) {
            String gp = p + ".completedGroups[" + i + "]";
            JsonNode group = groups.get(i);
            if (!group.isObject()) {
                throw ApiException.badRequest(gp + " must be an object");
            }
            requireText(group, "topic", gp, 160);
            requireStringArray(group, "courses", gp, 0, 100, 200);
        }
        if (courses.has("learning")) {
            requireStringArray(courses, "learning", p, 0, 100, 200);
        }
        if (courses.has("certificates")) {
            JsonNode certs = arr(courses, "certificates", p);
            if (certs.size() > 100) {
                throw ApiException.badRequest(p + ".certificates has too many items");
            }
            for (int i = 0; i < certs.size(); i++) {
                String cp = p + ".certificates[" + i + "]";
                JsonNode cert = certs.get(i);
                if (!cert.isObject()) {
                    throw ApiException.badRequest(cp + " must be an object");
                }
                requireText(cert, "title", cp, 240);
                optionalUrl(cert, "url", cp, false);
            }
        }
    }

    // ── Contact / footer ─────────────────────────────────────────────

    private void validateContact(JsonNode contact) {
        String p = "contact";
        requireText(contact, "label", p, 120);
        requireText(contact, "title", p, 200);
        requireText(contact, "infoHeading", p, 200);
        requireText(contact, "infoText", p, 2000);
        requireText(contact, "infoNote", p, 1000);
        JsonNode items = arr(contact, "items", p);
        if (items.size() > 30) {
            throw ApiException.badRequest(p + ".items has too many items");
        }
        for (int i = 0; i < items.size(); i++) {
            String ip = p + ".items[" + i + "]";
            JsonNode item = items.get(i);
            if (!item.isObject()) {
                throw ApiException.badRequest(ip + " must be an object");
            }
            requireText(item, "icon", ip, 100);
            requireText(item, "text", ip, 500);
            if (item.has("href") && !item.get("href").isNull()) {
                String href = optionalText(item, "href", ip, 500);
                if (!href.isEmpty() && !isSafeUrl(href, true, true, true)) {
                    throw ApiException.badRequest(ip + ".href is not a valid URL, mailto:, tel: or # link");
                }
            }
            if (item.has("external") && !item.get("external").isBoolean()) {
                throw ApiException.badRequest(ip + ".external must be boolean");
            }
        }
        requireText(contact, "availabilityHeading", p, 120);
        requireStringArray(contact, "availability", p, 0, 20, 200);
    }

    private void validateFooter(JsonNode footer) {
        String p = "footer";
        JsonNode headings = requireObject(footer, "headings", p);
        requireText(headings, "navigate", p + ".headings", 80);
        requireText(headings, "connect", p + ".headings", 80);
        requireText(headings, "resources", p + ".headings", 80);
        requireStringArray(footer, "taglineLines", p, 0, 10, 500);
        requireText(footer, "status", p, 80);
        requireText(footer, "ctaTitle", p, 160);
        requireText(footer, "ctaText", p, 1000);
        requireText(footer, "ctaLabel", p, 100);
        requireText(footer, "builtWithLabel", p, 100);
        requireText(footer, "copyrightSuffix", p, 120);
        requireText(footer, "wordmark", p, 40);
        requireTextMap(footer, "connectLabels", p);
        requireTextMap(footer, "bottomLabels", p);
        requireText(footer, "backToTopLabel", p, 100);
    }

    private void requireTextMap(JsonNode parent, String field, String path) {
        JsonNode map = requireObject(parent, field, path);
        if (map.isEmpty() || map.size() > 40) {
            throw ApiException.badRequest(path + "." + field + " must contain 1–40 entries");
        }
        Iterator<Map.Entry<String, JsonNode>> fields = map.fields();
        while (fields.hasNext()) {
            Map.Entry<String, JsonNode> entry = fields.next();
            if (!entry.getValue().isTextual()) {
                throw ApiException.badRequest(path + "." + field + "." + entry.getKey() + " must be text");
            }
            String value = entry.getValue().asText();
            if (value.isBlank() || value.length() > 120) {
                throw ApiException.badRequest(path + "." + field + "." + entry.getKey() + " must be 1–120 characters");
            }
        }
    }

    // ── Generic bounds / object-safety validation ───────────────────

    private void validateGeneric(JsonNode node, String path, int depth, int[] count) {
        if (++count[0] > MAX_NODES) {
            throw ApiException.badRequest("Content has too many entries");
        }
        if (depth > MAX_DEPTH) {
            throw ApiException.badRequest(path + " is nested too deeply");
        }
        if (node.isTextual()) {
            if (node.asText().length() > MAX_GENERIC_STRING) {
                throw ApiException.badRequest(path + " is too long");
            }
            return;
        }
        if (node.isArray()) {
            if (node.size() > 200) {
                throw ApiException.badRequest(path + " has too many items");
            }
            for (int i = 0; i < node.size(); i++) {
                validateGeneric(node.get(i), path + "[" + i + "]", depth + 1, count);
            }
            return;
        }
        if (node.isObject()) {
            if (node.size() > 100) {
                throw ApiException.badRequest(path + " has too many fields");
            }
            Iterator<Map.Entry<String, JsonNode>> fields = node.fields();
            while (fields.hasNext()) {
                Map.Entry<String, JsonNode> entry = fields.next();
                String key = entry.getKey();
                if (FORBIDDEN_KEYS.contains(key)) {
                    throw ApiException.badRequest(path + " contains a forbidden key");
                }
                if (key.length() > 120) {
                    throw ApiException.badRequest(path + " contains a key that is too long");
                }
                validateGeneric(entry.getValue(), path + "." + key, depth + 1, count);
            }
        }
    }

    // ── Helpers ──────────────────────────────────────────────────────

    public static void validateImageUrlField(String value, String fieldLabel) {
        if (value == null || value.isBlank()) {
            return;
        }
        if (!isSafeUrl(value.trim(), true, false, false)) {
            throw ApiException.badRequest(fieldLabel + " must be an http(s) URL or a site-relative path");
        }
        if (value.trim().length() > 500) {
            throw ApiException.badRequest(fieldLabel + " is too long");
        }
    }

    public static void validateWebUrlField(String value, String fieldLabel) {
        if (value == null || value.isBlank()) {
            return;
        }
        if (!isSafeUrl(value.trim(), false, false, false)) {
            throw ApiException.badRequest(fieldLabel + " must be an http(s) URL");
        }
        if (value.trim().length() > 500) {
            throw ApiException.badRequest(fieldLabel + " is too long");
        }
    }

    public static boolean isSafeUrl(String value, boolean allowRelative, boolean allowContact, boolean allowAnchor) {
        if (value == null || value.isBlank()) {
            return false;
        }
        String trimmed = value.trim();
        if (trimmed.length() > 2000 || trimmed.chars().anyMatch(Character::isISOControl)) {
            return false;
        }
        if (allowAnchor && trimmed.startsWith("#")) {
            return trimmed.length() > 1;
        }
        if (allowRelative && trimmed.startsWith("/") && !trimmed.startsWith("//")) {
            return true;
        }
        String lower = trimmed.toLowerCase();
        if (lower.startsWith("mailto:") || lower.startsWith("tel:")) {
            return allowContact && trimmed.length() > lower.indexOf(':') + 1;
        }
        if (!(lower.startsWith("http://") || lower.startsWith("https://"))) {
            return false;
        }
        try {
            URI uri = URI.create(trimmed);
            return uri.getHost() != null && !uri.getHost().isBlank();
        } catch (IllegalArgumentException e) {
            return false;
        }
    }

    private JsonNode obj(JsonNode parent, String field, String path) {
        return requireObject(parent, field, path);
    }

    private JsonNode arr(JsonNode parent, String field, String path) {
        return requireArray(parent, field, path);
    }

    private JsonNode requireObject(JsonNode parent, String field, String path) {
        JsonNode node = parent.get(field);
        if (node == null || !node.isObject()) {
            throw ApiException.badRequest(path + "." + field + " must be an object");
        }
        return node;
    }

    private JsonNode requireArray(JsonNode parent, String field, String path) {
        JsonNode node = parent.get(field);
        if (node == null || !node.isArray()) {
            throw ApiException.badRequest(path + "." + field + " must be an array");
        }
        return node;
    }

    private String requireText(JsonNode parent, String field, String path, int maxLen) {
        JsonNode node = parent.get(field);
        if (node == null || !node.isTextual()) {
            throw ApiException.badRequest(path + "." + field + " must be text");
        }
        String text = node.asText().trim();
        if (text.isEmpty()) {
            throw ApiException.badRequest(path + "." + field + " is required");
        }
        if (text.length() > maxLen) {
            throw ApiException.badRequest(path + "." + field + " must be at most " + maxLen + " characters");
        }
        return text;
    }

    private String optionalText(JsonNode parent, String field, String path, int maxLen) {
        JsonNode node = parent.get(field);
        if (node == null || node.isNull()) {
            return "";
        }
        if (!node.isTextual()) {
            throw ApiException.badRequest(path + "." + field + " must be text");
        }
        String text = node.asText().trim();
        if (text.length() > maxLen) {
            throw ApiException.badRequest(path + "." + field + " must be at most " + maxLen + " characters");
        }
        return text;
    }

    private void requireStringArray(JsonNode parent, String field, String path, int min, int max, int maxItemLen) {
        JsonNode node = requireArray(parent, field, path);
        if (node.size() < min || node.size() > max) {
            throw ApiException.badRequest(path + "." + field + " must contain " + min + "–" + max + " items");
        }
        for (int i = 0; i < node.size(); i++) {
            JsonNode item = node.get(i);
            if (!item.isTextual()) {
                throw ApiException.badRequest(path + "." + field + "[" + i + "] must be text");
            }
            String text = item.asText().trim();
            if (text.isEmpty()) {
                throw ApiException.badRequest(path + "." + field + "[" + i + "] cannot be empty");
            }
            if (text.length() > maxItemLen) {
                throw ApiException.badRequest(path + "." + field + "[" + i + "] is too long");
            }
        }
    }

    private void requireUrl(JsonNode parent, String field, String path, boolean allowRelative, boolean allowContact) {
        String value = requireText(parent, field, path, 500);
        if (!isSafeUrl(value, allowRelative, allowContact, false)) {
            throw ApiException.badRequest(path + "." + field + " is not a valid URL");
        }
    }

    private void optionalUrl(JsonNode parent, String field, String path, boolean allowRelative) {
        String value = optionalText(parent, field, path, 500);
        if (!value.isEmpty() && !isSafeUrl(value, allowRelative, false, false)) {
            throw ApiException.badRequest(path + "." + field + " is not a valid URL");
        }
    }
}
