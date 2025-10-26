package com.sortmyevent.repository;

import com.sortmyevent.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
  Optional<User> findByUsername(String username);
  Optional<User> findByEmail(String email);
  boolean existsByUsername(String username);
  boolean existsByEmail(String email);
  boolean existsByRole(User.Role role);
  List<User> findByRole(User.Role role);
  
  
}
