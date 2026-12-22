package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.MatchRequest;
import com.example.demo.dto.MatchResponse;
import com.example.demo.service.AiMatchingService;

@RestController
@RequestMapping("/ai")
@CrossOrigin("*")
public class AiMatchingController {

    @Autowired
    private AiMatchingService aiMatchingService;

    @PostMapping("/match")
    public List<MatchResponse> matchItems(
            @RequestBody MatchRequest request,
            @RequestHeader(value = "Authorization", required = false) String authHeader) {

        return aiMatchingService.findMatches(request.getDescription(), authHeader);

    }
}