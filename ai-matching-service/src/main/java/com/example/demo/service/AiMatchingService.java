package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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

        String url = "http://localhost:8080/items/all";

        ItemDTO[] items = restTemplate.getForObject(url, ItemDTO[].class);

        List<MatchResponse> matches = new ArrayList<>();

        if (items == null) {
            return matches;
        }

        for (ItemDTO item : items) {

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

        input = input.toLowerCase();
        databaseText = databaseText.toLowerCase();

        String[] words = input.split(" ");

        int matched = 0;

        for (String word : words) {
            if (databaseText.contains(word)) {
                matched++;
            }
        }

        return (matched * 100) / words.length;
    }
}