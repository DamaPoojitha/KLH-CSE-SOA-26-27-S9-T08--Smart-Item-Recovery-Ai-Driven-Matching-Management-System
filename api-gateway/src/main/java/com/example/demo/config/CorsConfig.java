package com.example.demo.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpServletResponseWrapper;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class CorsConfig implements Filter {

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        String origin = req.getHeader("Origin");
        if (origin == null || origin.trim().isEmpty()) {
            origin = "*";
        }

        // Set clean CORS headers on the gateway response
        res.setHeader("Access-Control-Allow-Origin", origin);
        res.setHeader("Access-Control-Allow-Credentials", "true");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS, HEAD");
        res.setHeader("Access-Control-Allow-Headers", "*");
        res.setHeader("Access-Control-Max-Age", "3600");

        // Preflight OPTIONS requests handled immediately
        if ("OPTIONS".equalsIgnoreCase(req.getMethod())) {
            res.setStatus(HttpServletResponse.SC_OK);
            return;
        }

        // Wrap response to ignore any duplicate CORS headers added by downstream microservices
        HttpServletResponseWrapper wrapper = new HttpServletResponseWrapper(res) {
            @Override
            public void addHeader(String name, String value) {
                if (isCorsHeader(name)) {
                    return; // Prevent duplicate CORS headers
                }
                super.addHeader(name, value);
            }

            @Override
            public void setHeader(String name, String value) {
                if (isCorsHeader(name)) {
                    return; // Prevent duplicate CORS headers
                }
                super.setHeader(name, value);
            }

            private boolean isCorsHeader(String name) {
                return name.equalsIgnoreCase("Access-Control-Allow-Origin")
                        || name.equalsIgnoreCase("Access-Control-Allow-Credentials")
                        || name.equalsIgnoreCase("Access-Control-Allow-Methods")
                        || name.equalsIgnoreCase("Access-Control-Allow-Headers");
            }
        };

        chain.doFilter(req, wrapper);
    }
}