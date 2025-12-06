package com.example.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.request.CreateItemRequestDto;
import com.example.demo.model.Item;
import com.example.demo.service.ItemService;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequestMapping("/api/items")
public class ItemController {

   private final ItemService itemService;

   public ItemController(ItemService itemService) {
      this.itemService = itemService;
   }

   // POST: Create an item
   @PostMapping
   public ResponseEntity<Item> createItem(@RequestBody CreateItemRequestDto requestDto) {
      try {
         Item createdItem = itemService.createItem(requestDto);
         return ResponseEntity.status(HttpStatus.CREATED).body(createdItem);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   // GET: Read all items
   @GetMapping
   public ResponseEntity<List<Item>> getAllItems() {
      try {
         List<Item> items = itemService.getAllItems();
         return ResponseEntity.ok(items);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   // GET: Read an item by name
   @GetMapping("/{name}")
   public ResponseEntity<Item> getItemByName(@PathVariable String name) {
      try {
         Item item = itemService.getItemByName(name);
         return ResponseEntity.ok(item);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   @GetMapping("/item-id/{id}")
   public ResponseEntity<Item> getItemById(@PathVariable String id) {
      try {
         Item item = itemService.getItemById(id);
         return ResponseEntity.ok(item);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   // PUT: Update an item
   @PutMapping("/{itemId}")
   @PreAuthorize("hasRole('ROLE_MANAGER')")
   public ResponseEntity<Item> updateItem(@PathVariable String itemId, @RequestBody CreateItemRequestDto requestDto) {
      try {
         Item updatedItem = itemService.updateItem(itemId, requestDto);
         return ResponseEntity.ok(updatedItem);
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

   // DELETE: Delete an item
   @DeleteMapping("/{id}")
   @PreAuthorize("hasRole('ROLE_MANAGER')")
   public ResponseEntity<Void> deleteItem(@PathVariable String id) {
      try {
         itemService.deleteItem(id);
         return ResponseEntity.noContent().build();
      } catch (Exception e) {
         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
      }
   }

}
