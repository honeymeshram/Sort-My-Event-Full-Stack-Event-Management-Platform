package com.sortmyevent.service;

import com.sortmyevent.config.JwtUtil;
import com.sortmyevent.dto.*;
import com.sortmyevent.entity.User;
import com.sortmyevent.exception.ResourceConflictException;
import com.sortmyevent.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {
  private final UserRepository userRepository;
  private final PasswordEncoder encoder;
  private final JwtUtil jwt;

  public JwtResponse signup(SignupRequest r) {
    if (r.getRole() == User.Role.ADMIN) {
      throw new IllegalArgumentException("Admin signup not allowed.");
    }
    if (userRepository.existsByUsername(r.getUsername()))
      throw new ResourceConflictException("Username already exists.");
    if (userRepository.existsByEmail(r.getEmail()))
      throw new ResourceConflictException("Email already registered.");

    User u = User.builder()
        .username(r.getUsername())
        .password(encoder.encode(r.getPassword()))
        .email(r.getEmail())
        .fullName(r.getFullName())
        .phone(r.getPhone())
        .address(r.getAddress())
        .role(r.getRole())
        .companyName(r.getCompanyName())
        .servicesProvided(r.getServicesProvided())
        .experienceYears(r.getExperienceYears())
        .gstNumber(r.getGstNumber())
        .build();

    userRepository.save(u);

    String token = jwt.generate(u.getUsername(), Map.of(
        "uid", u.getId(),
        "role", u.getRole().name()
    ));

    return new JwtResponse(token, u.getId(), u.getUsername(), u.getFullName(), u.getEmail(), u.getRole().name());
  }

  public JwtResponse login(LoginRequest r) {
    User u = userRepository.findByUsername(r.getUsername())
        .orElseThrow(() -> new IllegalArgumentException("Invalid username or password"));
    if (!encoder.matches(r.getPassword(), u.getPassword()))
      throw new IllegalArgumentException("Invalid username or password");

    String token = jwt.generate(u.getUsername(), Map.of(
        "uid", u.getId(),
        "role", u.getRole().name()
    ));

    return new JwtResponse(token, u.getId(), u.getUsername(), u.getFullName(), u.getEmail(), u.getRole().name());
  }
}
