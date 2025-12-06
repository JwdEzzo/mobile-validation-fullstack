package com.example.demo.security.managers;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.example.demo.model.Manager;
import com.example.demo.repository.ManagerRepository;

@Service
public class ManagerDetailsService implements UserDetailsService {

   private final ManagerRepository managerRepository;

   public ManagerDetailsService(ManagerRepository managerRepository) {
      this.managerRepository = managerRepository;
   }

   @Override
   public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
      Manager manager = managerRepository.findByUsername(username);
      if (manager == null) {
         throw new UsernameNotFoundException("Manager with username: " + username + " doesnt exist");
      }
      return new ManagerPrincipal(manager);
   }

}
