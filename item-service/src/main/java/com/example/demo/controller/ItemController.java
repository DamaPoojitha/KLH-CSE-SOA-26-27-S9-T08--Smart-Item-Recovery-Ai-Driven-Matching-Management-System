package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Item;
import com.example.demo.service.ItemService;

@RestController
@RequestMapping("/items")
@CrossOrigin("*")
public class ItemController {

    @Autowired
    private ItemService itemService;

    // Add Item
    @PostMapping("/add")
    public String addItem(@RequestBody Item item) {
        return itemService.addItem(item);
    }

    // View All Items
    @GetMapping("/all")
    public List<Item> getAllItems() {
        return itemService.getAllItems();
    }

    // View Lost Items
    @GetMapping("/lost")
    public List<Item> getLostItems() {
        return itemService.getLostItems();
    }

    // View Found Items
    @GetMapping("/found")
    public List<Item> getFoundItems() {
        return itemService.getFoundItems();
    }
}