package com.mobile_validation.project.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mobile_validation.project.dto.MobileValidationResponseDto;
import com.mobile_validation.project.service.MobileValidationApiService;

@RestController
@RequestMapping("/api/mobile-validation")
public class MobileValidationController {

   private final MobileValidationApiService mobileValidationApiService;

   public MobileValidationController(MobileValidationApiService mobileValidationApiService) {
      this.mobileValidationApiService = mobileValidationApiService;
   }

   @GetMapping("/validate/{mobileNumber}")
   public ResponseEntity<MobileValidationResponseDto> validateMobileNumber(@PathVariable String mobileNumber) {
      try {
         // removes spaces from the mobile number
         mobileNumber = mobileNumber.replaceAll("\\s+", "");

         if (mobileNumber.isEmpty() || mobileNumber.isBlank()) {
            MobileValidationResponseDto errorResponse = new MobileValidationResponseDto();
            errorResponse.setMessage("The mobile number is empty or blank");
            return ResponseEntity.badRequest().body(errorResponse);
         }

         // Check if contains only digits
         if (!mobileNumber.matches("[0-9]+")) {
            MobileValidationResponseDto errorResponse = new MobileValidationResponseDto();
            errorResponse.setMessage("The mobile number can only contain digits");
            return ResponseEntity.badRequest().body(errorResponse);
         }

         // check minimum length (7-15 digits)
         if (mobileNumber.length() < 7 || mobileNumber.length() > 15) { // Adjust range as needed
            MobileValidationResponseDto errorResponse = new MobileValidationResponseDto();
            errorResponse.setMessage("The mobile number length is invalid");
            return ResponseEntity.badRequest().body(errorResponse);
         }

         // Validate the mobile number
         MobileValidationResponseDto response = mobileValidationApiService.validateMobile(mobileNumber);

         if (response != null && Boolean.FALSE.equals(response.getValid())) {
            MobileValidationResponseDto errorResponse = new MobileValidationResponseDto();
            errorResponse.setMessage("The mobile number is not valid");
            return ResponseEntity.badRequest().body(errorResponse);
         }

         return ResponseEntity.ok(response);
      } catch (Exception e) {
         MobileValidationResponseDto errorResponse = new MobileValidationResponseDto();
         errorResponse.setMessage("An error occurred while validating the mobile number: " + e.getMessage());
         return ResponseEntity.badRequest().body(errorResponse);
      }
   }

   @GetMapping("/{mobileNumber}/validity")
   public ResponseEntity<Boolean> isPhoneValid(@PathVariable String mobileNumber) {
      try {
         Boolean isValid = mobileValidationApiService.isPhoneValid(mobileNumber);
         return ResponseEntity.ok(isValid);
      } catch (Exception e) {
         return ResponseEntity.badRequest().body(false);
      }
   }

}