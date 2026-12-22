package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.Item;
import com.example.demo.repository.ItemRepository;

@Service
public class ItemService {

    @Autowired
    private ItemRepository itemRepository;

    // Save a lost/found item
    public String addItem(Item item) {
        itemRepository.save(item);
        return "Item Added Successfully";
    }

    // Get all items
    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    // Get only LOST items
    public List<Item> getLostItems() {
        return itemRepository.findByStatus("LOST");
    }

    // Get only FOUND items
    public List<Item> getFoundItems() {
        return itemRepository.findByStatus("FOUND");
    }
}