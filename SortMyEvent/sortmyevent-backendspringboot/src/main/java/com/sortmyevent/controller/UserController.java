package com.sortmyevent.controller;

import com.sortmyevent.entity.User;
import com.sortmyevent.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public User getCurrentUser() {
        return userService.getCurrentUserProfile();
    }
    @PutMapping("/me")
    public User updateCurrentUser(@RequestBody User updated) {
        return userService.updateCurrentUserProfile(updated);
    }

}
