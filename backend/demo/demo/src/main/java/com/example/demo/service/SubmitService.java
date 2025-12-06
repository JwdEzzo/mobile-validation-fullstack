package com.example.demo.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.client.MobileValidationFeignClient;
import com.example.demo.dto.request.SubmitAnotherOrderRequestDto;
import com.example.demo.dto.request.SubmitOrderRequestDto;
import com.example.demo.dto.response.MobileValidationResponseDto;
import com.example.demo.model.Customer;
import com.example.demo.model.Item;
import com.example.demo.model.Order;
import com.example.demo.repository.CustomerRepository;
import com.example.demo.repository.ItemRepository;
import com.example.demo.repository.OrderRepository;
import com.example.demo.security.jwt.JwtService;

import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class SubmitService {

   private final CustomerRepository customerRepository;

   private final OrderRepository orderRepository;

   private final ItemRepository itemRepository;

   private final MobileValidationFeignClient mobileValidationFeignClient;

   private final BCryptPasswordEncoder encoder;

   public SubmitService(CustomerRepository customerRepository, OrderRepository orderRepository,
         ItemRepository itemRepository, MobileValidationFeignClient mobileValidationFeignClient,
         JwtService jwtService, AuthenticationManager authenticationManager, BCryptPasswordEncoder encoder) {
      this.customerRepository = customerRepository;
      this.orderRepository = orderRepository;
      this.itemRepository = itemRepository;
      this.mobileValidationFeignClient = mobileValidationFeignClient;
      this.encoder = encoder;

   }

   // Submit order
   @Transactional
   public Customer submitOrder(SubmitOrderRequestDto requestDto) {
      Customer customer = new Customer();
      Order order = new Order();

      if (customerRepository.findByPhone(requestDto.getPhone()) != null) {
         throw new RuntimeException("Customer already exists");
      }

      // Validating Phone Number
      MobileValidationResponseDto validationResponseDto = mobileValidationFeignClient
            .validateMobile(requestDto.getPhone());

      if (validationResponseDto.getValid() == true) {
         customer.setPhone(requestDto.getPhone());
      } else {
         throw new RuntimeException("Invalid phone number");
      }

      // Setting the customer
      customer.setAddress(requestDto.getAddress());
      customer.setFullName(requestDto.getFullName());
      customer.setCountryCode(validationResponseDto.getCountryCode());
      customer.setCountryName(validationResponseDto.getCountryName());
      customer.setCarrier(validationResponseDto.getCarrier());
      customer.setPassword(encoder.encode(requestDto.getPassword()));

      customerRepository.save(customer);

      // Setting the order

      order.setCustomer(customer);

      order.setItemsWithQuantities(requestDto.getItemsNamesWithQuantity());

      if (requestDto.getItemsNamesWithQuantity() == null) {
         throw new RuntimeException("Item names with quantity is required");
      }

      double totalPrice = requestDto
            .getItemsNamesWithQuantity()
            .entrySet().stream()
            .mapToDouble(entry -> {
               Item item = itemRepository.findByName(entry.getKey());
               if (item == null) {
                  throw new RuntimeException("Item not found: " + entry.getKey());
               }
               return item.getPrice() * entry.getValue();
            })
            .sum();
      order.setTotalPrice(totalPrice);

      orderRepository.save(order);

      return customer;

   }

   // Submit another order as a customer who already had order
   @Transactional
   public Order submitAnotherOrder(SubmitAnotherOrderRequestDto requestDto, String phone) {
      Customer customer = customerRepository.findByPhone(phone);
      Order order = new Order();

      if (requestDto.getItemsNamesWithQuantity() == null) {
         throw new RuntimeException("Item names with quantity is required");
      }

      order.setCustomer(customer);
      order.setItemsWithQuantities(requestDto.getItemsNamesWithQuantity());

      double totalPrice = requestDto
            .getItemsNamesWithQuantity()
            .entrySet().stream()
            .mapToDouble(entry -> {
               Item item = itemRepository.findByName(entry.getKey());
               if (item == null) {
                  throw new RuntimeException("Item not found: " + entry.getKey());
               }
               return item.getPrice() * entry.getValue();
            })
            .sum();
      order.setTotalPrice(totalPrice);

      orderRepository.save(order);

      return order;
   }

}