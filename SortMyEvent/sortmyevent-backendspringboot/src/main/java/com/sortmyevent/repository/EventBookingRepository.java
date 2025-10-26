// src/main/java/com/sortmyevent/repository/EventBookingRepository.java
package com.sortmyevent.repository;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.User;
import com.sortmyevent.entity.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EventBookingRepository extends JpaRepository<EventBooking, Long> {
  List<EventBooking> findByStatus(BookingStatus status);
  List<EventBooking> findByCustomer(User customer);
}
