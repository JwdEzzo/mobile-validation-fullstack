package com.example.demo.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.demo.dto.response.MobileValidationResponseDto;

@FeignClient(name = "mobile-validation", url = "${mobile.validation.service.url:http://localhost:8080}")
public interface MobileValidationFeignClient {

   @GetMapping("/api/mobile-validation/validate/{mobileNumber}")
   MobileValidationResponseDto validateMobile(@PathVariable String mobileNumber);

   @GetMapping("/api/mobile-validation/{mobileNumber}/validity")
   Boolean isPhoneValid(@PathVariable String mobileNumber);
}