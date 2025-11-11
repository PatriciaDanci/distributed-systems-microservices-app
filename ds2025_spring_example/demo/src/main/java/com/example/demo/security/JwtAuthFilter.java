package com.example.demo.security;

import com.example.demo.entities.Person;
import com.example.demo.repositories.PersonRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    @Autowired
    private JwtService jwtService;

    @Autowired
    private PersonRepository personRepository;

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {
        String path = request.getRequestURI();
        return path.startsWith("/auth/");
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
        System.out.println("=== JWT FILTER ACTIVE → " + request.getRequestURI() + " ===");

        // Extract the Authorization header
        final String authHeader = request.getHeader("Authorization");
        System.out.println("Authorization Header: " + authHeader);
        
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            System.out.println("No valid Authorization header found");
            filterChain.doFilter(request, response);
            return;
        }

        // Extract JWT
        final String jwt = authHeader.substring(7);
        System.out.println("JWT Token extracted: " + jwt.substring(0, Math.min(20, jwt.length())) + "...");
        
        final String username = jwtService.extractUsername(jwt);
        final String role = jwtService.extractRole(jwt);
        System.out.println("Extracted from JWT - Username: " + username + ", Role: " + role);

        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            Optional<Person> personOptional = personRepository.findByUsername(username);

            if (personOptional.isPresent() && jwtService.isTokenValid(jwt, username)) {
                Person person = personOptional.get();
                System.out.println("Person found in DB - Username: " + person.getUsername() + ", Role from DB: " + person.getRole());

                List<SimpleGrantedAuthority> authorities =
                        List.of(new SimpleGrantedAuthority(role));

                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(
                                person, null, authorities
                        );

                authToken.setDetails(
                        new WebAuthenticationDetailsSource().buildDetails(request)
                );

                SecurityContextHolder.getContext().setAuthentication(authToken);
                System.out.println("✓ AUTHENTICATION SUCCESSFUL - User: " + username + " with authorities: " + authorities);
            } else {
                System.out.println("✗ AUTHENTICATION FAILED - Person not found or token invalid");
            }
        } else {
            System.out.println("Username is null or authentication already exists");
        }

        filterChain.doFilter(request, response);
    }
}
