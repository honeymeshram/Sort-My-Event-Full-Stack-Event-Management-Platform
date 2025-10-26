// src/main/java/com/sortmyevent/repository/AssignedServiceRepository.java
package com.sortmyevent.repository;
import com.sortmyevent.entity.AssignedService;
import com.sortmyevent.entity.User;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.enums.ServiceAssignmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AssignedServiceRepository extends JpaRepository<AssignedService, Long> {
  List<AssignedService> findByVendor(User vendor);
  List<AssignedService> findByVendorAndStatus(User vendor, ServiceAssignmentStatus status);
  List<AssignedService> findByBooking(EventBooking booking);
  List<AssignedService> findByBookingId(Long bookingId);

}
