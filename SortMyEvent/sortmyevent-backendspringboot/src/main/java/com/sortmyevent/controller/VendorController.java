// src/main/java/com/sortmyevent/controller/VendorController.java
package com.sortmyevent.controller;

import com.sortmyevent.dto.ApiResponse;
import com.sortmyevent.entity.AssignedService;
import com.sortmyevent.entity.Payment;
import com.sortmyevent.entity.User;
import com.sortmyevent.service.VendorService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vendor")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class VendorController {

    private final VendorService vendorService;

    @GetMapping("/assigned")
    public List<AssignedService> getAssignedServices() {
        return vendorService.getAssignedServices();
    }

    @PostMapping("/complete/{eventId}")
    public ApiResponse completeService(@PathVariable Long eventId) {
        return vendorService.markCompleted(eventId);
    }

    @GetMapping("/payments")
    public List<Payment> getPayments() {
        return vendorService.getPayments();
    }

    @GetMapping("/profile")
    public User getProfile() {
        return vendorService.getVendorProfile();
    }

    @PutMapping("/profile")
    public ApiResponse updateProfile(@RequestBody User updated) {
        return vendorService.updateVendorProfile(updated);
    }
}
