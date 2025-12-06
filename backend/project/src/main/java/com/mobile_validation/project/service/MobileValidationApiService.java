package com.mobile_validation.project.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.mobile_validation.project.dto.MobileValidationResponseDto;

@Service
public class MobileValidationApiService {

   private final WebClient webClient;
   private final String apiKey;

   public MobileValidationApiService(@Value("${api.validation.key}") String apiKey,
         @Value("${api.validation.url}") String baseUrl) {
      this.apiKey = apiKey;
      this.webClient = WebClient.builder()
            .baseUrl(baseUrl)
            .build();
   }

   public MobileValidationResponseDto validateMobile(String mobileNumber) {
      return webClient
            .get()
            .uri(uriBuilder -> uriBuilder
                  .path("/validate")
                  .queryParam("access_key", apiKey)
                  .queryParam("number", mobileNumber)
                  .build())
            .retrieve()
            .bodyToMono(MobileValidationResponseDto.class)
            .block();
   }

   public boolean isPhoneValid(String phoneNumber) {
      try {
         MobileValidationResponseDto response = validateMobile(phoneNumber);
         return response != null && Boolean.TRUE.equals(response.getValid());
      } catch (Exception e) {
         throw new RuntimeException("Error validating phone number: " + e.getMessage());
      }
   }
}

// //https://apilayer.net/api/validate
//   // Helper function for mobile number input validation
//    /**
//     * Validates the format of a mobile number.
//     * 
//     * @param mobileNumber The mobile number to validate
//     * @return null if valid, error message string if invalid
//     */
//     private String validateMobileNumberFormat(String mobileNumber) {
//       if (mobileNumber == null) {
//          return "The mobile number is null";
//       }

//       // removes spaces from the mobile number
//       String cleanedNumber = mobileNumber.replaceAll("\\s+", "");

//       if (cleanedNumber.isEmpty() || cleanedNumber.isBlank()) {
//          return "The mobile number is empty or blank";
//       }

//       // Check if starts with + AND the rest are digits
//       if (!cleanedNumber.startsWith("+") || !cleanedNumber.substring(1).matches("[0-9]+")) {
//          return "The mobile number must start with '+' and can only contain digits after the '+'";
//       }

//       // check minimum length (+ followed by at least 7-15 digits)
//       if (cleanedNumber.length() < 8 || cleanedNumber.length() > 15) {
//          return "The mobile number length is invalid";
//       }

//       return null; // Valid
//    }