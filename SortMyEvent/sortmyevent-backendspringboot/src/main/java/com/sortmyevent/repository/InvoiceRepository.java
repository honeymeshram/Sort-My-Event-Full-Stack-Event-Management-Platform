// src/main/java/com/sortmyevent/repository/InvoiceRepository.java
package com.sortmyevent.repository;
import com.sortmyevent.entity.Invoice;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.enums.InvoiceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
  Optional<Invoice> findByBooking(EventBooking booking);
  List<Invoice> findByStatus(InvoiceStatus status);
  List<Invoice> findByBooking_Customer_Id(Long customerId);
//Find all unpaid invoices for a customer
List<Invoice> findByStatusAndBooking_Customer_Id(InvoiceStatus status, Long customerId);



}
