package com.example.demo.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Document(collection = "managers")
@NoArgsConstructor
@AllArgsConstructor
public class Manager {

   @Id
   private String id;

   private String username;

   @NotBlank(message = "Password is required")
   private String password;

   public Manager(String username, String password) {
      this.username = username;
      this.password = password;
   }

}
