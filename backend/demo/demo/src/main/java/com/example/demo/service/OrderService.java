package com.example.demo.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.demo.dto.request.SubmitAnotherOrderRequestDto;
import com.example.demo.model.Customer;
import com.example.demo.model.Item;
import com.example.demo.model.Order;
import com.example.demo.repository.CustomerRepository;
import com.example.demo.repository.ItemRepository;
import com.example.demo.repository.OrderRepository;

@Service
public class OrderService {

   private final OrderRepository orderRepository;
   private final CustomerRepository customerRepository;
   private final ItemRepository itemRepository;

   public OrderService(OrderRepository orderRepository, ItemRepository itemRepository,
         CustomerRepository customerRepository) {
      this.orderRepository = orderRepository;
      this.customerRepository = customerRepository;
      this.itemRepository = itemRepository;
   }

   // Get all orders
   public List<Order> getAllOrders() {
      return orderRepository.findAll();
   }

   // Get order by id
   public Order getOrderById(String id) {
      return orderRepository.findById(id).get();
   }

   // Get order by customerId
   public List<Order> getOrdersByCustomerId(String customerId) {
      Customer customer = customerRepository.findById(customerId).get();
      return orderRepository.findByCustomer(customer);
   }

   // Count orders by customer
   public long getOrderCountByCustomer(String customerName) {
      Customer customer = customerRepository.findByFullName(customerName);
      if (customer == null) {
         throw new RuntimeException("Customer not found :" + customer);
      }
      return orderRepository.countByCustomer(customer);
   }

   // Get total prices of all orders by a customer
   public long calculateTotalPrice(String customerName) {
      Customer customer = customerRepository.findByFullName(customerName);
      if (customer == null) {
         throw new RuntimeException("Customer not found :" + customer);
      }
      List<Order> orders = orderRepository.findByCustomer(customer);
      long totalPrice = 0;
      for (Order order : orders) {
         totalPrice += order.getTotalPrice();
      }
      return totalPrice;
   }

   // Delete order only by the customer who placed the order
   public void deleteOrderByOwner(String id, String phone) {
      Customer customer = customerRepository.findByPhone(phone);
      Order order = orderRepository.findById(id).get();
      if (customer == null) {
         throw new RuntimeException("Customer doesnt exist of phone: " + phone);
      }

      if (!customer.getPhone().equals(order.getCustomer().getPhone())) {
         throw new RuntimeException("You are not allowed to cancel an order which is not yours");
      }
      orderRepository.deleteById(id);
   }

   // Update an order only by the customer who placed the order
   public void updateOrder(String oldOrderId, SubmitAnotherOrderRequestDto requestDto, String phone) {
      Order orderToUpdate = orderRepository.findById(oldOrderId).get();
      Customer customer = customerRepository.findByPhone(phone);
      if (customer == null) {
         throw new RuntimeException("Customer doesnt exist of phone: " + phone);
      }
      if (!customer.getPhone().equals(orderToUpdate.getCustomer().getPhone())) {
         throw new RuntimeException("You are not allowed to update an order which is not yours");
      }
      orderToUpdate.setItemsWithQuantities(requestDto.getItemsNamesWithQuantity());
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
      orderToUpdate.setTotalPrice(totalPrice);
      orderRepository.save(orderToUpdate);
   }

   public Map<String, Integer> findItemsWithQuantitesByOrderId(String orderId) {
      Order order = orderRepository.findById(orderId).get();
      return order.getItemsWithQuantities();
   }
}
