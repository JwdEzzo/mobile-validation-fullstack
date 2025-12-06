package com.example.demo.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.model.Customer;

@Repository
public interface CustomerRepository extends MongoRepository<Customer, String> {
   Customer findByFullName(String fullName);

   Customer findByPhone(String phone);

   void deleteByFullName(String fullName);

}
