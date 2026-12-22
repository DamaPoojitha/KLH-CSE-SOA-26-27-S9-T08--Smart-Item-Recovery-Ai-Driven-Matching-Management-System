package com.example.demo.dto;

public class LoginResponse {

    private String token;
    private String type = "Bearer";
    private String email;
    private String name;
    private String rollNo;
    private String role;
    private String message;

    public LoginResponse() {
    }

    public LoginResponse(String token, String email, String name, String rollNo, String role, String message) {
        this.token = token;
        this.type = "Bearer";
        this.email = email;
        this.name = name;
        this.rollNo = rollNo;
        this.role = role;
        this.message = message;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRollNo() {
        return rollNo;
    }

    public void setRollNo(String rollNo) {
        this.rollNo = rollNo;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
