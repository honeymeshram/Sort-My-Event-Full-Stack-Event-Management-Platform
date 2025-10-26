// src/main/java/com/sortmyevent/repository/EventTypeRepository.java
package com.sortmyevent.repository;
import com.sortmyevent.entity.EventType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface EventTypeRepository extends JpaRepository<EventType, Long> {
  boolean existsByNameIgnoreCase(String name);
  Optional<EventType> findByNameIgnoreCase(String name);
}

