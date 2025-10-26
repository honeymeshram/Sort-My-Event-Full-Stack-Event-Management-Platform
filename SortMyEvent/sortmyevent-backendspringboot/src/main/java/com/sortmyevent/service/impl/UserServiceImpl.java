package com.sortmyevent.service.impl;

import com.sortmyevent.entity.User;
import com.sortmyevent.repository.UserRepository;
import com.sortmyevent.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public User getById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id " + id));
    }

    @Override
    public User save(User user) {
        return userRepository.save(user);
    }

    @Override
    public List<User> getAllVendors() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.VENDOR)
                .collect(Collectors.toList());
    }

    @Override
    public boolean existsByRole(User.Role role) {
        return userRepository.existsByRole(role);
    }

    @Override
    public User getCurrentUserProfile() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
    }

    @Override
    public User updateCurrentUserProfile(User updated) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User existing = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

        // Update allowed fields depending on role
        existing.setEmail(updated.getEmail());
        existing.setFullName(updated.getFullName());
        existing.setPhone(updated.getPhone());
        existing.setAddress(updated.getAddress());

        if (existing.getRole() == User.Role.VENDOR) {
            existing.setCompanyName(updated.getCompanyName());
            existing.setServicesProvided(updated.getServicesProvided());
            existing.setExperienceYears(updated.getExperienceYears());
            existing.setGstNumber(updated.getGstNumber());
        }

        // For ADMIN or CUSTOMER, vendor-specific fields are ignored

        return userRepository.save(existing);
    }
}
