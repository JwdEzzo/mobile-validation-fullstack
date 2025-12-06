package com.example.demo.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Document(collection = "customers")
@NoArgsConstructor
@AllArgsConstructor
public class Customer {

   @Id
   private String id;

   @NotBlank(message = "Full name is required")
   private String fullName;

   @NotBlank(message = "Address is required")
   private String address;

   @NotBlank(message = "Phone is required")
   private String phone;

   @NotBlank
   @Size(min = 6, message = "Password must be at least 6 characters long")
   private String password;

   @JsonProperty("country_code")
   private String countryCode;

   @JsonProperty("country_name")
   private String countryName;

   @JsonProperty("carrier")
   private String carrier;

}
