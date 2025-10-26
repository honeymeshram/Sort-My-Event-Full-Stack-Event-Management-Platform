package com.sortmyevent.service;

import com.sortmyevent.entity.User;
import java.util.List;

public interface UserService {
    User getById(Long id);
    User save(User user);
    List<User> getAllVendors();
    boolean existsByRole(User.Role role);

    // Get the currently authenticated user's profile
    User getCurrentUserProfile();

    // Update the currently authenticated user's profile
    User updateCurrentUserProfile(User updated);
}
