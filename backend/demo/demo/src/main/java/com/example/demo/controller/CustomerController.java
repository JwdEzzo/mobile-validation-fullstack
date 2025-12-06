package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.request.UpdateCustomerRequestDto;
import com.example.demo.dto.response.ErrorResponseDto;
import com.example.demo.model.Customer;
import com.example.demo.service.CustomerService;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class CustomerController {

   private final CustomerService customerService;

   public CustomerController(CustomerService customerService) {
      this.customerService = customerService;
   }

   // @GetMapping("/{fullName}")
   // public ResponseEntity<Customer> getCustomerByFullName(@PathVariable String fullName) {
   //    try {
   //       Customer customer = customerService.getCustomerByFullName(fullName);
   //       return ResponseEntity.ok(customer);
   //    } catch (Exception e) {
   //       return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
   //    }
   // }

   @GetMapping
   public ResponseEntity<List<Customer>> getAllCustomers() {
      try {
         List<Customer> customers = customerService.getAllCustomers();
         return ResponseEntity.ok(customers);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   @GetMapping("/{phone}")
   public ResponseEntity<Customer> getCustomerByPhone(@PathVariable String phone) {
      try {
         Customer customer = customerService.getCustomerByPhone(phone);
         return ResponseEntity.ok(customer);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   @PutMapping("/{customerId}")
   public ResponseEntity<?> updateCustomer(@PathVariable String customerId,
         @RequestBody UpdateCustomerRequestDto requestDto) {
      try {
         customerService.updateCustomer(customerId, requestDto);
         return ResponseEntity.ok().build();
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ErrorResponseDto(e.getMessage()));
      }
   }

   @DeleteMapping("/{id}")
   public ResponseEntity<Void> deleteCustomer(@PathVariable String id, Authentication authentication) {
      try {
         customerService.deleteCustomer(id);
         return ResponseEntity.noContent().build();
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

}
