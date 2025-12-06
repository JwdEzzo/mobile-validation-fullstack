package com.example.demo.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginResponseDto {

   private String token;
   private String phone;
   private String message;
   private String role;

   public LoginResponseDto(String token, String phone, String message) {
      this(token, phone, message, null);
   }

}
