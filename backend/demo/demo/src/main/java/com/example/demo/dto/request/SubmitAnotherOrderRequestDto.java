package com.example.demo.dto.request;

import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SubmitAnotherOrderRequestDto {

   private String password;

   private Map<String, Integer> itemsNamesWithQuantity;

}
