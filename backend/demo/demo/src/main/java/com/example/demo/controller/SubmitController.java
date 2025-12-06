package com.example.demo.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.request.SubmitAnotherOrderRequestDto;
import com.example.demo.dto.request.SubmitOrderRequestDto;
import com.example.demo.model.Customer;
import com.example.demo.model.Order;
import com.example.demo.security.customers.CustomerPrincipal;
import com.example.demo.service.SubmitService;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequestMapping("/api/submit")
public class SubmitController {

   private final SubmitService submitService;

   public SubmitController(SubmitService submitService) {
      this.submitService = submitService;
   }

   // POST: Submit an order
   @PostMapping
   public ResponseEntity<Customer> submitOrder(@RequestBody SubmitOrderRequestDto requestDto) {
      try {
         Customer submittedCustomer = submitService.submitOrder(requestDto);
         return ResponseEntity.status(HttpStatus.CREATED).body(submittedCustomer);
      } catch (Exception e) {
         e.printStackTrace();
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   @PostMapping("/another")
   public ResponseEntity<Order> submitAnotherOrder(@RequestBody SubmitAnotherOrderRequestDto requestDto,
         @AuthenticationPrincipal CustomerPrincipal customerPrincipal) {
      try {
         String phone = customerPrincipal.getUsername();
         Order submittedOrder = submitService.submitAnotherOrder(requestDto, phone);
         return ResponseEntity.status(HttpStatus.CREATED).body(submittedOrder);
      } catch (Exception e) {
         e.printStackTrace();
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

}
