package com.example.demo.security.customers;

import java.util.Collection;
import java.util.Collections;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.example.demo.model.Customer;

public class CustomerPrincipal implements UserDetails {

   private final Customer customer;

   public CustomerPrincipal(Customer customer) {
      this.customer = customer;
   }

   @Override
   public Collection<? extends GrantedAuthority> getAuthorities() {
      return Collections.singleton(new SimpleGrantedAuthority("ROLE_CUSTOMER"));
   }

   @Override
   public String getPassword() {
      return customer.getPassword();
   }

   @Override
   public String getUsername() {
      return customer.getPhone();
   }

   @Override
   public boolean isAccountNonExpired() {
      return true;
   }

   @Override
   public boolean isAccountNonLocked() {
      return true;
   }

   @Override
   public boolean isCredentialsNonExpired() {
      return true;
   }

   @Override
   public boolean isEnabled() {
      return true;
   }

}
