package com.example.demo.configuration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.demo.model.Manager;
import com.example.demo.repository.ManagerRepository;
import com.example.demo.service.ManagerAuthService;

@Component
public class DataInitializer implements CommandLineRunner {

   @Autowired
   private BCryptPasswordEncoder encoder;

   @Autowired
   private ManagerAuthService managerAuthService;

   @Autowired
   private ManagerRepository managerRepository;

   @Override
   public void run(String... args) throws Exception {
      Manager manager = new Manager();
      if (managerRepository.findByUsername("admin123") == null) {
         manager.setUsername("admin123");

         String encodedPassword = encoder.encode("admin123");
         manager.setPassword(encodedPassword);

         managerRepository.save(manager);

      }

   }

}
