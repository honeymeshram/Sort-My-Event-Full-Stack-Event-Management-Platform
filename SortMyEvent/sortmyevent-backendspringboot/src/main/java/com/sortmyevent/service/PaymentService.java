// src/main/java/com/sortmyevent/service/PaymentService.java
package com.sortmyevent.service;

import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.Payment;
import com.sortmyevent.entity.User;
import com.sortmyevent.entity.enums.PaymentStatus;
import com.sortmyevent.entity.enums.PaymentType;
import com.sortmyevent.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentService {
    private final PaymentRepository paymentRepository;

    public Payment recordCustomerPayment(EventBooking booking, BigDecimal amount, String ref) {
        Payment payment = Payment.builder()
                .type(PaymentType.CUSTOMER)
                .booking(booking)
                .amount(amount)
                .status(PaymentStatus.SUCCESS)
                .reference(ref)
                .updatedAt(OffsetDateTime.now())
                .build();
        return paymentRepository.save(payment);
    }

    public Payment recordVendorPayment(User vendor, BigDecimal amount, String ref) {
        Payment payment = Payment.builder()
                .type(PaymentType.VENDOR)
                .vendor(vendor)
                .amount(amount)
                .status(PaymentStatus.SUCCESS)
                .reference(ref)
                .updatedAt(OffsetDateTime.now())
                .build();
        return paymentRepository.save(payment);
    }

    public List<Payment> getVendorPayments(User vendor) {
        return paymentRepository.findByTypeAndVendor(PaymentType.VENDOR, vendor);
    }

    public List<Payment> getCustomerPayments(EventBooking booking) {
        return paymentRepository.findByTypeAndBooking(PaymentType.CUSTOMER, booking);
    }
}
