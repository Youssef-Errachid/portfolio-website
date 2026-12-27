package com.youssef.portfolio.dto;

public record LoginResponse(
        String token,
        String tokenType,
        long expiresInSeconds,
        AdminUserInfo user
) {
}
