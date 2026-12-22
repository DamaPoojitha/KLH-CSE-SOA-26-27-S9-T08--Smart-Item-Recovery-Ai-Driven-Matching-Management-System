package com.example.demo.service;

import com.example.demo.dto.LoginRequest;
import com.example.demo.dto.LoginResponse;
import com.example.demo.dto.RegisterRequest;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository repository;

    @Autowired
    private JwtUtil jwtUtil;

    public String register(RegisterRequest request) {

        if (repository.existsByEmail(request.getEmail())) {
            return "Email already exists";
        }

        User user = new User();

        user.setName(request.getName());
        user.setRollNo(request.getRollNo());
        user.setUsername(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole("ROLE_USER");

        repository.save(user);

        return "User Registered Successfully";
    }

    public LoginResponse authenticate(LoginRequest request) {

        User user = repository.findByEmail(request.getEmail());

        if (user == null) {
            return null;
        }

        if (!user.getPassword().equals(request.getPassword())) {
            return null;
        }

        String role = user.getRole() != null ? user.getRole() : "ROLE_USER";
        String token = jwtUtil.generateToken(user.getEmail(), role, user.getName(), user.getRollNo());

        return new LoginResponse(token, user.getEmail(), user.getName(), user.getRollNo(), role, "Login Successful");
    }

    public String login(LoginRequest request) {
        LoginResponse resp = authenticate(request);
        if (resp != null) {
            return "Login Successful";
        }
        return "Invalid Credentials";
    }
}