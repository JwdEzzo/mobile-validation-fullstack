package com.example.demo.security.customers;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.example.demo.model.Customer;
import com.example.demo.repository.CustomerRepository;

@Service
public class CustomerDetailsService implements UserDetailsService {

   private CustomerRepository customerRepository;

   public CustomerDetailsService(CustomerRepository customerRepository) {
      this.customerRepository = customerRepository;
   }

   @Override
   public UserDetails loadUserByUsername(String phone) throws UsernameNotFoundException {
      Customer customer = customerRepository.findByPhone(phone);
      if (customer == null) {
         throw new UsernameNotFoundException("Customer with phone number: " + phone + " doesnt exist");
      }
      return new CustomerPrincipal(customer);
   }

}
