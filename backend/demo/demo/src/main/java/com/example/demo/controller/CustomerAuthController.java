package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.request.CustomerLoginRequestDto;
import com.example.demo.dto.response.LoginResponseDto;
import com.example.demo.service.CustomerService;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequestMapping("/api/auth")
public class CustomerAuthController {

   @Autowired
   private CustomerService customerService;

   @PostMapping("/login")
   @SuppressWarnings("CallToPrintStackTrace")
   public ResponseEntity<LoginResponseDto> login(@RequestBody CustomerLoginRequestDto requestDto) {
      try {
         LoginResponseDto responseDto = customerService.verify(requestDto);
         return ResponseEntity.status(HttpStatus.ACCEPTED).body(responseDto);
      } catch (Exception e) {
         // log real error
         e.printStackTrace();
         return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
               .body(new LoginResponseDto(null, null, e.getMessage()));
      }
   }

}
