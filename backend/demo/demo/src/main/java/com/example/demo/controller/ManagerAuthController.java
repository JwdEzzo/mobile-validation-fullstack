package com.example.demo.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.request.ManagerLoginRequestDto;
import com.example.demo.dto.response.LoginResponseDto;
import com.example.demo.service.ManagerAuthService;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequestMapping("/api/auth/manager")
public class ManagerAuthController {

   private final ManagerAuthService managerAuthService;

   public ManagerAuthController(ManagerAuthService managerAuthService) {
      this.managerAuthService = managerAuthService;
   }

   @PreAuthorize("hasRole('ROLE_MANAGER')")
   @PostMapping("/register")
   public ResponseEntity<String> register(@RequestBody ManagerLoginRequestDto requestDto) {
      managerAuthService.createManager(requestDto);
      return ResponseEntity.status(HttpStatus.CREATED).body("Manager registered successfully");
   }

   @PostMapping("/login")
   public ResponseEntity<LoginResponseDto> login(@RequestBody ManagerLoginRequestDto requestDto) {
      try {
         LoginResponseDto responseDto = managerAuthService.login(requestDto);
         return ResponseEntity.status(HttpStatus.ACCEPTED).body(responseDto);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
               .body(new LoginResponseDto(null, requestDto.getUsername(), e.getMessage()));
      }
   }
}
