package com.example.demo.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.model.Customer;
import com.example.demo.model.Order;

@Repository
public interface OrderRepository extends MongoRepository<Order, String> {
   List<Order> findByCustomer(Customer customer);

   long countByCustomer(Customer customer);
}
