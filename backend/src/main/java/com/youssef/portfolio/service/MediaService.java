package com.youssef.portfolio.service;

import com.youssef.portfolio.dto.MediaResponse;
import com.youssef.portfolio.exception.ApiException;
import com.youssef.portfolio.model.MediaFile;
import com.youssef.portfolio.repository.MediaFileRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.Instant;
import java.util.Arrays;
import java.util.UUID;

@Service
public class MediaService {

    private final MediaFileRepository mediaFileRepository;
    private final Path uploadDir;
    private final long maxBytes;

    public MediaService(MediaFileRepository mediaFileRepository,
                        @Value("${app.uploads.dir}") String uploadDir,
                        @Value("${app.uploads.max-bytes}") long maxBytes) {
        this.mediaFileRepository = mediaFileRepository;
        this.uploadDir = Paths.get(uploadDir).toAbsolutePath().normalize();
        this.maxBytes = maxBytes;
    }

    @Transactional
    public MediaResponse uploadImage(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw ApiException.badRequest("Image file is required");
        }
        if (file.getSize() > maxBytes) {
            throw ApiException.badRequest("Image is too large (maximum 5MB)");
        }
        byte[] header;
        try (InputStream in = file.getInputStream()) {
            header = in.readNBytes(16);
        } catch (IOException e) {
            throw ApiException.internal("Could not read uploaded file");
        }
        ImageType type = ImageType.detect(header);
        if (type == null) {
            throw ApiException.badRequest("Only JPEG, PNG, WebP and GIF images are allowed");
        }
        String filename = UUID.randomUUID().toString().replace("-", "") + "." + type.extension;
        Path destination = uploadDir.resolve(filename).normalize();
        if (!destination.startsWith(uploadDir)) {
            throw ApiException.badRequest("Invalid filename");
        }
        try {
            Files.createDirectories(uploadDir);
            try (InputStream in = file.getInputStream()) {
                Files.copy(in, destination, StandardCopyOption.REPLACE_EXISTING);
            }
        } catch (IOException e) {
            throw ApiException.internal("Could not store uploaded image");
        }
        String originalName = file.getOriginalFilename() == null
                ? filename
                : file.getOriginalFilename().replaceAll("[\\r\\n\\\\/]", "_");
        if (originalName.length() > 255) {
            originalName = originalName.substring(0, 255);
        }
        MediaFile entity = new MediaFile();
        entity.setFilename(filename);
        entity.setOriginalName(originalName);
        entity.setContentType(type.contentType);
        entity.setSizeBytes(file.getSize());
        entity.setUrl("/uploads/" + filename);
        entity.setCreatedAt(Instant.now());
        mediaFileRepository.save(entity);
        return new MediaResponse(entity.getId(), entity.getUrl(), entity.getFilename(),
                entity.getOriginalName(), entity.getContentType(), entity.getSizeBytes(),
                entity.getCreatedAt().toString());
    }

    private enum ImageType {
        JPEG("image/jpeg", "jpg", new byte[]{(byte) 0xFF, (byte) 0xD8, (byte) 0xFF}),
        PNG("image/png", "png", new byte[]{(byte) 0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A}),
        GIF("image/gif", "gif", new byte[]{'G', 'I', 'F', '8'}),
        WEBP("image/webp", "webp", new byte[]{'R', 'I', 'F', 'F'});

        final String contentType;
        final String extension;
        final byte[] magic;

        ImageType(String contentType, String extension, byte[] magic) {
            this.contentType = contentType;
            this.extension = extension;
            this.magic = magic;
        }

        static ImageType detect(byte[] header) {
            for (ImageType type : values()) {
                if (header.length >= type.magic.length
                        && Arrays.equals(Arrays.copyOf(header, type.magic.length), type.magic)) {
                    if (type == WEBP) {
                        // RIFF....WEBP
                        if (header.length < 12 || header[8] != 'W' || header[9] != 'E'
                                || header[10] != 'B' || header[11] != 'P') {
                            continue;
                        }
                    }
                    return type;
                }
            }
            return null;
        }
    }
}
