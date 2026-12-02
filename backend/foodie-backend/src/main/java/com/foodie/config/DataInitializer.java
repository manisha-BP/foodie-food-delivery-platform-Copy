package com.foodie.config;


import com.foodie.user.entity.Role;
import com.foodie.user.repository.RoleRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initializeRoles(
            RoleRepository roleRepository) {

        return args -> {

            createRoleIfNotExists(roleRepository, "CUSTOMER");

            createRoleIfNotExists(
                    roleRepository, "RESTAURANT_OWNER");

            createRoleIfNotExists(
                    roleRepository, "DELIVERY_PARTNER");

            createRoleIfNotExists(roleRepository, "ADMIN");
        };
    }

    private void createRoleIfNotExists(
            RoleRepository repository,
            String roleName) {

        if (repository.findByName(roleName).isEmpty()) {
            repository.save(new Role(roleName));
        }
    }
}
