package com.sortmyevent.controller;

import com.sortmyevent.entity.EventType;
import com.sortmyevent.service.EventTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/event-types")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class EventTypeController {

    private final EventTypeService eventTypeService;

    @GetMapping
    public List<EventType> getAllEventTypes() {
        return eventTypeService.getAll();
    }
}
