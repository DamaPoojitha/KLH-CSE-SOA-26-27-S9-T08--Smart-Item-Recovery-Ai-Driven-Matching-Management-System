package com.example.demo.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.Notification;
import com.example.demo.repository.NotificationRepository;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    // Send notification
    public String sendNotification(Notification notification) {

        notification.setCreatedAt(LocalDateTime.now());
        notification.setStatus("UNREAD");

        notificationRepository.save(notification);

        return "Notification Sent Successfully";
    }

    // View all notifications
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    // View notifications for one user
    public List<Notification> getUserNotifications(String email) {
        return notificationRepository.findByEmail(email);
    }
}