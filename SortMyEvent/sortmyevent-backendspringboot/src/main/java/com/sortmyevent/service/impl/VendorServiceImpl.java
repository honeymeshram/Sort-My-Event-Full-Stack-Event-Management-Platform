package com.sortmyevent.service.impl;

import com.sortmyevent.dto.ApiResponse;
import com.sortmyevent.entity.AssignedService;
import com.sortmyevent.entity.Payment;
import com.sortmyevent.entity.User;
import com.sortmyevent.repository.UserRepository;
import com.sortmyevent.service.VendorService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VendorServiceImpl implements VendorService {

    // Add repository for fetching vendor data
    private final UserRepository userRepository;

    @Override
    public List<AssignedService> getAssignedServices() {
        // implement logic to fetch assigned services
        return List.of();
    }

    @Override
    public ApiResponse markCompleted(Long eventId) {
        // implement your completion logic
        return null;
    }

    @Override
    public List<Payment> getPayments() {
        // implement logic to fetch payments
        return List.of();
    }

    @Override
    public User getVendorProfile() {
        // Fetch currently authenticated vendor details
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User vendor = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("Vendor not found: " + username));
        return vendor;
    }

    @Override
    public ApiResponse updateVendorProfile(User updated) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User vendor = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("Vendor not found: " + username));

        vendor.setFullName(updated.getFullName());
        vendor.setEmail(updated.getEmail());
        vendor.setPhone(updated.getPhone());
        vendor.setCompanyName(updated.getCompanyName());
        vendor.setServicesProvided(updated.getServicesProvided());
        vendor.setExperienceYears(updated.getExperienceYears());
        vendor.setGstNumber(updated.getGstNumber());
        vendor.setAddress(updated.getAddress());

        userRepository.save(vendor);
        return new ApiResponse(true, "Profile updated successfully");
    }

}
