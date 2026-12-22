package com.example.demo.config;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletRequestWrapper;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.security.Key;
import java.util.*;

/**
 * Validates JWT Bearer tokens at the API Gateway for protected microservice routes.
 */
@Component
@Order(Ordered.HIGHEST_PRECEDENCE + 1)
public class JwtAuthFilter implements Filter {

    // Must match the signing key used by user-service JwtUtil
    private static final String SECRET_STRING = "KLHSmartItemRecoverySecretKey2026SecureJwtTokenKeyForMicroservicesSystem!";
    private final Key key = Keys.hmacShaKeyFor(SECRET_STRING.getBytes());

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        String path = req.getRequestURI();

        // Allow CORS preflight, public auth endpoints, error, and actuator endpoints
        if ("OPTIONS".equalsIgnoreCase(req.getMethod())
                || path.startsWith("/auth/")
                || path.equals("/auth")
                || path.startsWith("/actuator/")
                || path.equals("/error")) {
            chain.doFilter(request, response);
            return;
        }

        String authHeader = req.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            sendUnauthorized(res, "Missing or invalid Authorization header. Please log in.");
            return;
        }

        String token = authHeader.substring(7).trim();
        try {
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();

            String email = claims.getSubject();
            String role = claims.get("role", String.class);

            // Propagate authenticated user identity headers to downstream services
            HttpServletRequestWrapper wrappedRequest = new HttpServletRequestWrapper(req) {
                @Override
                public String getHeader(String name) {
                    if ("X-User-Email".equalsIgnoreCase(name)) return email;
                    if ("X-User-Role".equalsIgnoreCase(name)) return role != null ? role : "ROLE_USER";
                    return super.getHeader(name);
                }

                @Override
                public Enumeration<String> getHeaders(String name) {
                    if ("X-User-Email".equalsIgnoreCase(name)) {
                        return Collections.enumeration(List.of(email != null ? email : ""));
                    }
                    if ("X-User-Role".equalsIgnoreCase(name)) {
                        return Collections.enumeration(List.of(role != null ? role : "ROLE_USER"));
                    }
                    return super.getHeaders(name);
                }

                @Override
                public Enumeration<String> getHeaderNames() {
                    Set<String> names = new LinkedHashSet<>(Collections.list(super.getHeaderNames()));
                    names.add("X-User-Email");
                    names.add("X-User-Role");
                    return Collections.enumeration(names);
                }
            };

            chain.doFilter(wrappedRequest, response);
        } catch (ExpiredJwtException e) {
            sendUnauthorized(res, "Session expired. Please log in again.");
        } catch (Exception e) {
            sendUnauthorized(res, "Invalid authentication token.");
        }
    }

    private void sendUnauthorized(HttpServletResponse res, String message) throws IOException {
        res.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        res.setContentType("application/json");
        res.setCharacterEncoding("UTF-8");
        res.getWriter().write("{\"status\":401,\"error\":\"Unauthorized\",\"message\":\"" + message + "\"}");
    }
}

