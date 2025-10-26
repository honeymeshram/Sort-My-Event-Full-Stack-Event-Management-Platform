package com.sortmyevent.startup;

import com.sortmyevent.entity.EventType;
import com.sortmyevent.entity.User;
import com.sortmyevent.repository.EventTypeRepository;
import com.sortmyevent.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

  private final UserRepository userRepository;
  private final EventTypeRepository eventTypeRepository;
  private final PasswordEncoder encoder;

  @Override
  public void run(String... args) {
    seedAdminUser();
    seedEventTypes();
  }

  private void seedAdminUser() {
    if (!userRepository.existsByRole(User.Role.ADMIN)) {
      var admin = User.builder()
          .username("admin")
          .password(encoder.encode("Admin@12345"))
          .email("admin@sortmyevent.com")
          .fullName("System Admin")
          .phone("9999999999")
          .role(User.Role.ADMIN)
          .build();
      userRepository.save(admin);
      System.out.println("Seeded admin: admin / Admin@12345");
    }
  }

  private void seedEventTypes() {
    seedEventType("Wedding", new BigDecimal("50000"));
    seedEventType("Birthday", new BigDecimal("15000"));
    seedEventType("Conference", new BigDecimal("70000"));
    seedEventType("Concert", new BigDecimal("85000"));
    seedEventType("Corporate Meeting", new BigDecimal("40000"));
    seedEventType("Trade Show", new BigDecimal("100000"));
    seedEventType("Product Launch", new BigDecimal("75000"));
    seedEventType("Charity Gala", new BigDecimal("60000"));
    seedEventType("Festival", new BigDecimal("120000"));
    seedEventType("Workshop", new BigDecimal("18000"));
  }

  private void seedEventType(String name, BigDecimal basePrice) {
    if (!eventTypeRepository.existsByNameIgnoreCase(name)) {
      EventType eventType = new EventType();
      eventType.setName(name);
      eventType.setBasePrice(basePrice);
      eventTypeRepository.save(eventType);
      System.out.println("Seeded event type: " + name + " with base price " + basePrice);
    }
  }
}
