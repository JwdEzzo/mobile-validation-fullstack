package com.mobile_validation.project.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonInclude.Include;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true) // ignore any JSON properties that don't have corresponding fields in DTO
@JsonInclude(Include.NON_NULL) // when converting your object to JSON, excludes any fields that have null values
public class MobileValidationResponseDto {

   @JsonProperty("valid")
   private Boolean valid;

   @JsonProperty("number")
   private String number;

   @JsonProperty("local_format")
   private String localFormat;

   @JsonProperty("international_format")
   private String internationalFormat;

   @JsonProperty("country_prefix")
   private String countryPrefix;

   @JsonProperty("country_code")
   private String countryCode;

   @JsonProperty("country_name")
   private String countryName;

   @JsonProperty("location")
   private String location;

   @JsonProperty("carrier")
   private String carrier;

   @JsonProperty("line_type")
   private String lineType;

   @JsonProperty("message")
   private String message;

}
