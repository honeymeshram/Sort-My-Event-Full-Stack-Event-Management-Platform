// src/main/java/com/sortmyevent/repository/PaymentRepository.java
package com.sortmyevent.repository;
import com.sortmyevent.entity.Payment;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.User;
import com.sortmyevent.entity.enums.PaymentStatus;
import com.sortmyevent.entity.enums.PaymentType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
  List<Payment> findByTypeAndBooking(PaymentType type, EventBooking booking);
  List<Payment> findByTypeAndVendor(PaymentType type, User vendor);
  List<Payment> findByStatus(PaymentStatus  status);

}
