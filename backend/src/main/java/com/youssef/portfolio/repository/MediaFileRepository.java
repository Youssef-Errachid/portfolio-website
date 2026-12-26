package com.youssef.portfolio.repository;

import com.youssef.portfolio.model.MediaFile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MediaFileRepository extends JpaRepository<MediaFile, Long> {
    List<MediaFile> findAllByOrderByCreatedAtDesc();

    Optional<MediaFile> findByFilename(String filename);
}
