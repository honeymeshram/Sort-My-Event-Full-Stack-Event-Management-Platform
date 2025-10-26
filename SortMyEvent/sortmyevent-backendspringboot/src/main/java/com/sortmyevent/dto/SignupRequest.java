package com.sortmyevent.dto;

import com.sortmyevent.entity.User;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.util.List;

@Data
public class SignupRequest {
  @NotBlank @Size(min = 3, max = 50)
  private String username;

  @NotBlank @Size(min = 8, message = "Password must be at least 8 chars")
  private String password;

  @NotBlank @Email
  private String email;

  @NotBlank
  private String fullName;

  @NotBlank
  @Pattern(regexp = "^[0-9]{10}$", message = "Phone must be 10 digits")
  private String phone;

  private String address;

  @NotNull
  private User.Role role;

  // Vendor-specific
  private String companyName;
  private List<String> servicesProvided;
  @Min(0)
  private Integer experienceYears;
  private String gstNumber;
}
