package com.sortmyevent.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "users")
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class User {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @NotBlank @Size(min = 3, max = 50)
  @Column(nullable = false, unique = true)
  private String username;

  @NotBlank @Size(min = 6)
  @Column(nullable = false)
  private String password; // stored as BCrypt hash

  @NotBlank @Email
  @Column(nullable = false, unique = true)
  private String email;

  @NotBlank
  private String fullName;

  @NotBlank
  @Column(length = 15)
  private String phone;

  private String address;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private Role role;

  // Vendor-only fields
  private String companyName;

  @ElementCollection
  @CollectionTable(name = "user_services", joinColumns = @JoinColumn(name = "user_id"))
  @Column(name = "service_name")
  private List<String> servicesProvided;

  private Integer experienceYears;
  private String gstNumber;

  public enum Role { ADMIN, CUSTOMER, VENDOR }
}
