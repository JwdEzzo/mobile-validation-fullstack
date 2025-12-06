package com.example.demo.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.model.Item;

@Repository
public interface ItemRepository extends MongoRepository<Item, String> {
   Item findByName(String name);

   void deleteByName(String name);

}
