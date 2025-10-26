// src/main/java/com/sortmyevent/service/AssignedServiceService.java
package com.sortmyevent.service;

import com.sortmyevent.entity.AssignedService;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.User;
import com.sortmyevent.entity.enums.ServiceAssignmentStatus;
import com.sortmyevent.repository.AssignedServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AssignedServiceService {
    private final AssignedServiceRepository assignedServiceRepository;

    public AssignedService assignVendor(EventBooking booking, String serviceName, User vendor) {
        AssignedService assignment = AssignedService.builder()
                .booking(booking)
                .serviceName(serviceName)
                .vendor(vendor)
                .status(ServiceAssignmentStatus.ASSIGNED)
                .build();
        return assignedServiceRepository.save(assignment);
    }

    public List<AssignedService> getByVendor(User vendor) {
        return assignedServiceRepository.findByVendor(vendor);
    }

    public AssignedService markCompleted(Long id) {
        AssignedService as = assignedServiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assigned service not found"));
        as.setStatus(ServiceAssignmentStatus.COMPLETED);
        return assignedServiceRepository.save(as);
    }

    public List<AssignedService> getByBooking(EventBooking booking) {
        return assignedServiceRepository.findByBooking(booking);
    }
}
