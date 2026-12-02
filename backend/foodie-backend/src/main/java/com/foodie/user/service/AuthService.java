package com.foodie.user.service;

import com.foodie.security.JwtService;
import com.foodie.user.dto.AuthResponse;
import com.foodie.user.dto.LoginRequest;
import com.foodie.user.dto.RegisterRequest;
import com.foodie.user.entity.Role;
import com.foodie.user.entity.User;
import com.foodie.user.repository.RoleRepository;
import com.foodie.user.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // CUSTOMER REGISTRATION
    @Transactional
    public AuthResponse register(RegisterRequest request) {

        String normalizedEmail =
                request.email().trim().toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new IllegalArgumentException(
                    "Email is already registered"
            );
        }

        Role customerRole = roleRepository.findByName("CUSTOMER")
                .orElseThrow(() -> new IllegalStateException(
                        "CUSTOMER role is not initialized"
                ));

        User user = new User();

        user.setFullName(request.fullName());
        user.setEmail(normalizedEmail);
        user.setPhone(request.phone());
        user.setPassword(
                passwordEncoder.encode(request.password())
        );
        user.setRoles(Set.of(customerRole));

        User savedUser = userRepository.save(user);

        Set<String> roles = getRoleNames(savedUser);

        String token = jwtService.generateToken(
                savedUser.getEmail(), roles
        );

        return new AuthResponse(
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                roles,
                token
        );
    }

    // CUSTOMER LOGIN
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {

        String normalizedEmail =
                request.email().trim().toLowerCase(Locale.ROOT);

        // 1. Fetch user by email
        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new InvalidCredentialsException(
                        "Invalid email or password"
                ));

        // 2. Verify password using BCrypt
        boolean passwordMatches = passwordEncoder.matches(
                request.password(),
                user.getPassword()
        );

        if (!passwordMatches) {
            throw new InvalidCredentialsException(
                    "Invalid email or password"
            );
        }

        // 3. Check whether account is enabled
        if (!user.isEnabled()) {
            throw new InvalidCredentialsException(
                    "Your account is disabled"
            );
        }

        // 4. Extract user roles
        Set<String> roles = getRoleNames(user);

        // 5. Generate JWT
        String token = jwtService.generateToken(
                user.getEmail(),
                roles
        );

        // 6. Return authenticated user details
        return new AuthResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                roles,
                token
        );
    }

    private Set<String> getRoleNames(User user) {

        return user.getRoles()
                .stream()
                .map(Role::getName)
                .collect(Collectors.toSet());
    }
}
