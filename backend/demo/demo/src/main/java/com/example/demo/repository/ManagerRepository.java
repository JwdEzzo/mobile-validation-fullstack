package com.example.demo.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.model.Manager;

@Repository
public interface ManagerRepository extends MongoRepository<Manager, String> {

   Manager findByUsername(String username);

}
