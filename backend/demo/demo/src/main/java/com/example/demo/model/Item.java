package com.example.demo.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Document(collection = "items")
@NoArgsConstructor
@AllArgsConstructor
public class Item {

   @Id
   private String id;

   @NotBlank(message = "Name is required")
   private String name;

   @NotBlank(message = "Category is required")
   private String category;

   @NotBlank(message = "Price is required")
   private double price;

}
