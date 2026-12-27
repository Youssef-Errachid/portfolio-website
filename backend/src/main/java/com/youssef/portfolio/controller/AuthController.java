package com.youssef.portfolio.controller;

import com.youssef.portfolio.dto.AdminUserInfo;
import com.youssef.portfolio.dto.LoginRequest;
import com.youssef.portfolio.dto.LoginResponse;
import com.youssef.portfolio.exception.ApiException;
import com.youssef.portfolio.model.AdminUser;
import com.youssef.portfolio.repository.AdminUserRepository;
import com.youssef.portfolio.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(AdminUserRepository adminUserRepository,
                          PasswordEncoder passwordEncoder,
                          JwtService jwtService) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        AdminUser user = adminUserRepository.findByUsername(request.username().trim())
                .orElse(null);
        if (user == null || !passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw ApiException.unauthorized("Invalid username or password");
        }
        String token = jwtService.generateToken(user);
        return new LoginResponse(token, "Bearer", jwtService.getExpirationSeconds(),
                new AdminUserInfo(user.getUsername(),
                        user.getDisplayName() == null ? user.getUsername() : user.getDisplayName()));
    }

    @GetMapping("/me")
    public AdminUserInfo me(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            throw ApiException.unauthorized("Authentication required");
        }
        AdminUser user = adminUserRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> ApiException.unauthorized("Authentication required"));
        return new AdminUserInfo(user.getUsername(),
                user.getDisplayName() == null ? user.getUsername() : user.getDisplayName());
    }

}
