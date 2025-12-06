package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.request.SubmitAnotherOrderRequestDto;
import com.example.demo.model.Order;
import com.example.demo.security.customers.CustomerPrincipal;
import com.example.demo.service.OrderService;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class OrderController {

   private final OrderService orderService;

   public OrderController(OrderService orderService) {
      this.orderService = orderService;
   }

   // GET: Read all orders
   @GetMapping
   public ResponseEntity<List<Order>> getAllOrders() {
      try {
         List<Order> orders = orderService.getAllOrders();
         return ResponseEntity.ok(orders);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   // GET: Read order by id
   @GetMapping("/order-id/{id}")
   public ResponseEntity<Order> getOrderById(@PathVariable String id) {
      try {
         Order order = orderService.getOrderById(id);
         return ResponseEntity.ok(order);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   // GET: Read orders by customerId
   @GetMapping("/{customerId}")
   public ResponseEntity<List<Order>> getOrdersByCustomerId(@PathVariable String customerId) {
      try {
         List<Order> orders = orderService.getOrdersByCustomerId(customerId);
         return ResponseEntity.status(HttpStatus.OK).body(orders);
      } catch (Exception e) {
         e.printStackTrace();
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();

      }
   }

   // GET: number of orders by a customer name
   @GetMapping("/count/{customerName}")
   public ResponseEntity<Long> getOrderCountByCustomerName(@PathVariable String customerName) {
      try {
         Long count = orderService.getOrderCountByCustomer(customerName);
         return ResponseEntity.status(HttpStatus.OK).body(count);
      } catch (Exception e) {
         e.printStackTrace();
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   // GET: total price of all orders by a customer name
   @GetMapping("/total/{customerName}")
   public ResponseEntity<Long> calculateTotalPrice(@PathVariable String customerName) {
      try {
         Long totalPrice = orderService.calculateTotalPrice(customerName);
         return ResponseEntity.status(HttpStatus.OK).body(totalPrice);
      } catch (Exception e) {
         e.printStackTrace();
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   // UPDATE : update an order, pass the id, the requestDto , and the phone to verify
   @PutMapping("/update/{id}")
   public ResponseEntity<Void> updateOrder(@PathVariable String id,
         @RequestBody SubmitAnotherOrderRequestDto requestDto,
         @AuthenticationPrincipal CustomerPrincipal customerPrincipal) {
      try {
         String phone = customerPrincipal.getUsername();
         orderService.updateOrder(id, requestDto, phone);
         return ResponseEntity.noContent().build();
      } catch (Exception e) {
         e.printStackTrace();
         return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
      }
   }

   // DELETE : order by id
   @DeleteMapping("/delete/{id}")
   public ResponseEntity<Void> deleteOrderById(@PathVariable String id,
         @AuthenticationPrincipal CustomerPrincipal customerPrincipal) {
      try {
         String phone = customerPrincipal.getUsername();
         orderService.deleteOrderByOwner(id, phone);
         return ResponseEntity.noContent().build();
      } catch (Exception e) {
         e.printStackTrace();
         return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
      }
   }

}