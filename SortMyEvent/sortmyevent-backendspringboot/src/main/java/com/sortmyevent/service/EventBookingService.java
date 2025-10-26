// src/main/java/com/sortmyevent/service/EventBookingService.java
package com.sortmyevent.service;

import com.sortmyevent.dto.BookingDto;
import com.sortmyevent.entity.EventBooking;
import com.sortmyevent.entity.User;
import com.sortmyevent.entity.enums.BookingStatus;
import com.sortmyevent.repository.EventBookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EventBookingService {
    private final EventBookingRepository bookingRepository;

    public EventBooking bookEvent(EventBooking booking) {
    	booking.setStatus(BookingStatus.PENDING);

        booking.setCreatedAt(OffsetDateTime.now());
        return bookingRepository.save(booking);
    }

    public List<EventBooking> getAllPending() {
        return bookingRepository.findByStatus(BookingStatus.PENDING);
    }

    public List<EventBooking> getByCustomer(User customer) {
        return bookingRepository.findByCustomer(customer);
    }

    public EventBooking approveBooking(Long bookingId) {
        EventBooking booking = getById(bookingId);
        booking.setStatus(BookingStatus.APPROVED);
        booking.setApprovedAt(OffsetDateTime.now());
        return bookingRepository.save(booking);
    }

    public EventBooking markCompleted(Long bookingId) {
        EventBooking booking = getById(bookingId);
        booking.setStatus(BookingStatus.COMPLETED);
        booking.setCompletedAt(OffsetDateTime.now());
        return bookingRepository.save(booking);
    }

    public EventBooking getById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id " + id));
    }
    public List<BookingDto> getBookingsDtoForCustomer(User customer) {
        List<EventBooking> bookings = getByCustomer(customer);
        return bookings.stream()
                .map(b -> new BookingDto(
                        b.getId(),
                        b.getCustomer().getFullName(),
                        b.getEventType().getName(),
                        b.getEventDate(),
                        b.getLocation(),
                        b.getBudget(),
                        b.getStatus().name()
                ))
                .collect(Collectors.toList());
    }

}
