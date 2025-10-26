package com.sortmyevent.controller;

import com.sortmyevent.dto.*;
import com.sortmyevent.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

  private final AuthService auth;

  @PostMapping("/signup")
  public JwtResponse signup(@Valid @RequestBody SignupRequest req) {
    return auth.signup(req);
  }

  @PostMapping("/login")
  public JwtResponse login(@Valid @RequestBody LoginRequest req) {
    return auth.login(req);
  }
}
