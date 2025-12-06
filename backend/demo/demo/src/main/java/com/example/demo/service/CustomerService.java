package com.example.demo.service;

import java.util.List;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.client.MobileValidationFeignClient;
import com.example.demo.dto.request.CustomerLoginRequestDto;
import com.example.demo.dto.request.UpdateCustomerRequestDto;
import com.example.demo.dto.response.LoginResponseDto;
import com.example.demo.dto.response.MobileValidationResponseDto;
import com.example.demo.model.Customer;
import com.example.demo.repository.CustomerRepository;
import com.example.demo.security.jwt.JwtService;

@Service
public class CustomerService {

   private final CustomerRepository customerRepository;

   private final BCryptPasswordEncoder encoder;

   private final JwtService jwtService;

   private final AuthenticationManager authenticationManager;

   private final MobileValidationFeignClient mobileValidationFeignClient;

   public CustomerService(CustomerRepository customerRepository,
         MobileValidationFeignClient mobileValidationFeignClient, AuthenticationManager authenticationManager,
         JwtService jwtService, BCryptPasswordEncoder encoder) {
      this.customerRepository = customerRepository;
      this.mobileValidationFeignClient = mobileValidationFeignClient;
      this.authenticationManager = authenticationManager;
      this.jwtService = jwtService;
      this.encoder = encoder;
   }

   public Customer getCustomerByFullName(String fullName) {
      Customer customer = customerRepository.findByFullName(fullName);
      if (customer == null) {
         throw new RuntimeException("Customer with phone: " + fullName + " not found");
      }
      return customer;
   }

   public Customer getCustomerByPhone(String phone) {
      Customer customer = customerRepository.findByPhone(phone);
      if (customer == null) {
         throw new RuntimeException("Customer with phone: " + phone + " not found");
      }
      return customer;
   }

   public List<Customer> getAllCustomers() {
      return customerRepository.findAll();
   }

   @Transactional
   public void updateCustomer(String customerId, UpdateCustomerRequestDto requestDto) {
      Customer customer = customerRepository.findById(customerId)
            .orElseThrow(() -> new RuntimeException("Customer not found"));
      customer.setFullName(requestDto.getFullName());
      customer.setAddress(requestDto.getAddress());

      // Validate phone number
      MobileValidationResponseDto validationResponseDto = mobileValidationFeignClient
            .validateMobile(requestDto.getPhone());

      if (validationResponseDto.getValid() == true) {
         customer.setPhone(requestDto.getPhone());
      } else {
         throw new RuntimeException("Invalid phone number");
      }

      customer.setCountryCode(validationResponseDto.getCountryCode());
      customer.setCountryName(validationResponseDto.getCountryName());
      customer.setCarrier(validationResponseDto.getCarrier());

      // Only update password if provided and not empty
      if (requestDto.getPassword() != null && !requestDto.getPassword().trim().isEmpty()) {
         customer.setPassword(encoder.encode(requestDto.getPassword()));
      }

      customerRepository.save(customer);
   }

   public void deleteCustomer(String id) {
      customerRepository.deleteById(id);
   }

   public LoginResponseDto verify(CustomerLoginRequestDto requestDto) {
      try {
         Customer customer = customerRepository.findByPhone(requestDto.getPhone());
         if (customer == null) {
            throw new RuntimeException("Customer not found with phone : " + requestDto.getPhone());
         }

         Authentication authentication = authenticationManager
               .authenticate(new UsernamePasswordAuthenticationToken(requestDto.getPhone(), requestDto.getPassword()));

         if (authentication.isAuthenticated()) {
            String token = jwtService.generateToken(requestDto.getPhone(), "ROLE_CUSTOMER");
            return new LoginResponseDto(token, requestDto.getPhone(), "Login successful", "ROLE_CUSTOMER");
         }

      } catch (Exception e) {
         e.printStackTrace();
         System.out.println("Authentication failed for user: " + requestDto.getPhone());
         throw new RuntimeException("Invalid Credentials");
      }
      return null;
   }

}
