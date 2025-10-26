// src/main/java/com/sortmyevent/service/VendorService.java
package com.sortmyevent.service;

import com.sortmyevent.dto.ApiResponse;
import com.sortmyevent.entity.AssignedService;
import com.sortmyevent.entity.Payment;
import com.sortmyevent.entity.User;

import java.util.List;

public interface VendorService {
    List<AssignedService> getAssignedServices();
    ApiResponse markCompleted(Long eventId);
    List<Payment> getPayments();
    User getVendorProfile();
    ApiResponse updateVendorProfile(User updated);
}
