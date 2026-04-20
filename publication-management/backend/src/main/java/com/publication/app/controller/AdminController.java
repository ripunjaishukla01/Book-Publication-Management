package com.publication.app.controller;

import com.publication.app.entity.Admin;
import com.publication.app.repository.AdminRepository;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminRepository adminRepository;

    public AdminController(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    @PostMapping("/login")
    public String login(@RequestBody Admin admin) {
        return adminRepository.findByUsernameAndPassword(admin.getUsername(), admin.getPassword())
                .map(a -> "Login Successful")
                .orElse("Invalid Username or Password");
    }
}