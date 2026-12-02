package com.foodie.user.dto;

import java.util.Set;

public record AuthResponse(
        Long userId,
        String fullName,
        String email,
        Set<String> roles,
        String token
) {
}
