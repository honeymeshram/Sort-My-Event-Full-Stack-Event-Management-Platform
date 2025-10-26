// src/main/java/com/sortmyevent/service/EventTypeService.java
package com.sortmyevent.service;

import com.sortmyevent.entity.EventType;
import com.sortmyevent.repository.EventTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EventTypeService {
    private final EventTypeRepository eventTypeRepository;

    public EventType addEventType(EventType type) {
        if (eventTypeRepository.existsByNameIgnoreCase(type.getName())) {
            throw new RuntimeException("Event type already exists");
        }
        return eventTypeRepository.save(type);
    }

    public List<EventType> getAll() {
        return eventTypeRepository.findAll();
    }

    public EventType getById(Long id) {
        return eventTypeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event type not found"));
    }
}
