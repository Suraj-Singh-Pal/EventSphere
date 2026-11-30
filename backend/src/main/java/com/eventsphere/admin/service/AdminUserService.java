package com.eventsphere.admin.service;

import com.eventsphere.admin.dto.AdminUserResponse;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminUserService {

    private final UserRepository userRepository;

    public AdminUserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<AdminUserResponse> getAllUsers() {
        return userRepository.findAllByOrderByIdAsc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private AdminUserResponse mapToResponse(User user) {
    return new AdminUserResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getRole(),
            user.isEnabled(),
            user.getCreatedAt()
    );
}

public AdminUserResponse updateUserStatus(Long userId, boolean enabled) {

    User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));

    user.setEnabled(enabled);

    User updatedUser = userRepository.save(user);

    return mapToResponse(updatedUser);
}

}