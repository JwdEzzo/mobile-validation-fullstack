package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.request.CreateItemRequestDto;
import com.example.demo.model.Item;
import com.example.demo.repository.ItemRepository;

@Service
public class ItemService {

   @Autowired
   private ItemRepository itemRepository;

   // Create a new item
   public Item createItem(CreateItemRequestDto requestDto) {
      Item item = new Item();
      item.setName(requestDto.getName());
      item.setCategory(requestDto.getCategory());
      item.setPrice(requestDto.getPrice());
      return itemRepository.save(item);
   }

   // Read all items
   public List<Item> getAllItems() {
      return itemRepository.findAll();
   }

   // Read an item by name
   public Item getItemByName(String name) {
      return itemRepository.findByName(name);
   }

   public Item getItemById(String id) {
      return itemRepository.findById(id).get();
   }

   // Update an item
   public Item updateItem(String itemId, CreateItemRequestDto requestDto) {
      Item item = itemRepository.findById(itemId).get();

      item.setName(requestDto.getName());
      item.setCategory(requestDto.getCategory());
      item.setPrice(requestDto.getPrice());
      return itemRepository.save(item);
   }

   // Delete an item
   public void deleteItem(String id) {
      itemRepository.deleteById(id);
   }
}
