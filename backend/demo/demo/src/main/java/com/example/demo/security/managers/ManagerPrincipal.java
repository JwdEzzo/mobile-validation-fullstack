package com.example.demo.security.managers;

import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.example.demo.model.Manager;

public class ManagerPrincipal implements UserDetails {

   private final Manager manager;

   public ManagerPrincipal(Manager manager) {
      this.manager = manager;
   }

   @Override
   public Collection<? extends GrantedAuthority> getAuthorities() {
      return List.of(new SimpleGrantedAuthority("ROLE_MANAGER"));
   }

   @Override
   public String getPassword() {
      return manager.getPassword();
   }

   @Override
   public String getUsername() {
      return manager.getUsername();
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
