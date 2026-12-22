package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.example.demo.dto.ItemDTO;
import com.example.demo.dto.MatchResponse;

@Service
public class AiMatchingService {

    @Autowired
    private RestTemplate restTemplate;

    // Fetch all items from Item Service
    public List<MatchResponse> findMatches(String userDescription) {
        return findMatches(userDescription, null);
    }

    /**
     * Fetch all items from Item Service via API Gateway using the caller's Bearer token.
     */
    public List<MatchResponse> findMatches(String userDescription, String authHeader) {

        List<MatchResponse> matches = new ArrayList<>();
        if (userDescription == null || userDescription.trim().isEmpty()) {
            return matches;
        }

        String url = "http://localhost:8080/items/all";
        ItemDTO[] items;

        if (authHeader != null && !authHeader.trim().isEmpty()) {
            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", authHeader);
            HttpEntity<Void> entity = new HttpEntity<>(headers);
            ResponseEntity<ItemDTO[]> response = restTemplate.exchange(url, HttpMethod.GET, entity, ItemDTO[].class);
            items = response.getBody();
        } else {
            items = restTemplate.getForObject(url, ItemDTO[].class);
        }

        if (items == null) {
            return matches;
        }

        for (ItemDTO item : items) {
            if (item.getDescription() == null || item.getDescription().trim().isEmpty()) {
                continue;
            }

            int similarity = calculateSimilarity(userDescription, item.getDescription());

            if (similarity >= 40) {
                matches.add(new MatchResponse(item, similarity));
            }
        }

        // Highest similarity first
        matches.sort((a, b) -> b.getSimilarity() - a.getSimilarity());

        return matches;
    }

    // Simple AI Matching Algorithm
    private int calculateSimilarity(String input, String databaseText) {

        input = input.toLowerCase().trim();
        databaseText = databaseText.toLowerCase();

        String[] words = input.split("\\s+");
        if (words.length == 0) {
            return 0;
        }

        int matched = 0;

        for (String word : words) {
            if (!word.isEmpty() && databaseText.contains(word)) {
                matched++;
            }
        }

        return (matched * 100) / words.length;
    }
}
