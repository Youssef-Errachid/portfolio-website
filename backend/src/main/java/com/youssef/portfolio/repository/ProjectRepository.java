package com.youssef.portfolio.repository;

import com.youssef.portfolio.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, String> {
    List<Project> findAllByOrderByDisplayOrderAscCreatedAtAsc();

    List<Project> findByPublishedTrueOrderByDisplayOrderAscCreatedAtAsc();
}
