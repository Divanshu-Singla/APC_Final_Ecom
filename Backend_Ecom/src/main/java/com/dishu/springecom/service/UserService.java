package com.dishu.springecom.service;

import com.dishu.springecom.model.User;
import com.dishu.springecom.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    
    @Autowired
    private UserRepo userRepo;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    public User createUser(String username, String password, String role) {
        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(role);
        user.setEnabled(true);
        return userRepo.save(user);
    }
    
    public Optional<User> findByUsername(String username) {
        return userRepo.findByUsername(username);
    }
    
    public boolean existsByUsername(String username) {
        return userRepo.existsByUsername(username);
    }
    
    public User save(User user) {
        return userRepo.save(user);
    }
}
