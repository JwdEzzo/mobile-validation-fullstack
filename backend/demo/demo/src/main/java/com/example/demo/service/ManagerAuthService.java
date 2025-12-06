package com.example.demo.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.dto.request.ManagerLoginRequestDto;
import com.example.demo.dto.response.LoginResponseDto;
import com.example.demo.model.Manager;
import com.example.demo.repository.ManagerRepository;
import com.example.demo.security.jwt.JwtService;

@Service
public class ManagerAuthService {

   private final ManagerRepository managerRepository;

   private final AuthenticationManager authenticationManager;

   private final JwtService jwtService;

   private final BCryptPasswordEncoder encoder;

   public ManagerAuthService(ManagerRepository managerRepository, AuthenticationManager authenticationManager,
         JwtService jwtService, BCryptPasswordEncoder encoder) {
      this.managerRepository = managerRepository;
      this.authenticationManager = authenticationManager;
      this.jwtService = jwtService;
      this.encoder = encoder;
   }

   public void createManager(ManagerLoginRequestDto requestDto) {
      if (managerRepository.findByUsername(requestDto.getUsername()) != null) {
         throw new RuntimeException("Manager with username: " + requestDto.getUsername() + " already exists");
      }
      Manager manager = new Manager();
      manager.setUsername(requestDto.getUsername());
      manager.setPassword(encoder.encode(requestDto.getPassword()));
      managerRepository.save(manager);
   }

   public LoginResponseDto login(ManagerLoginRequestDto requestDto) {
      Manager manager = managerRepository.findByUsername(requestDto.getUsername());
      if (manager == null) {
         throw new RuntimeException("Manager not found with username : " + requestDto.getUsername());
      }

      Authentication authentication = authenticationManager
            .authenticate(new UsernamePasswordAuthenticationToken(requestDto.getUsername(), requestDto.getPassword()));

      if (authentication.isAuthenticated()) {
         String token = jwtService.generateToken(requestDto.getUsername(), "ROLE_MANAGER");
         return new LoginResponseDto(token, requestDto.getUsername(), "Manager login successful", "ROLE_MANAGER");
      }

      throw new RuntimeException("Invalid manager credentials");
   }
}
