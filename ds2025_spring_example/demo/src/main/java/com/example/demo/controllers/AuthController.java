package com.example.demo.controllers;

import com.example.demo.dtos.LoginDTO;
import com.example.demo.dtos.LoginResponseDTO;
import com.example.demo.dtos.PersonDTO;
import com.example.demo.dtos.PersonDetailsDTO;
import com.example.demo.security.JwtService;
import com.example.demo.services.PersonService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.tags.Tag;

import java.net.URI;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
@Validated
@Tag(name = "Authentication", description = "Endpoints for login and registration")
public class AuthController {

    private final PersonService personService;
    private final JwtService jwtService;

    public AuthController(PersonService personService, JwtService jwtService) {
        this.personService = personService;
        this.jwtService = jwtService;
    }

    //login user
    @Operation(summary = "Authenticate user", description = "Authenticate a user and return a JWT token and basic user info.")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Authenticated",
            content = @Content(mediaType = "application/json", schema = @Schema(implementation = LoginResponseDTO.class))),
        @ApiResponse(responseCode = "401", description = "Invalid credentials")
    })
    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody LoginDTO loginDTO) {
        PersonDTO loggedInPerson = personService.login(loginDTO);

        // Generate token
        String token = jwtService.generateToken(
                loggedInPerson.getUsername(),
                loggedInPerson.getRole().name()
        );

        // Create response without password
        LoginResponseDTO response = new LoginResponseDTO(
                token,
                loggedInPerson.getUsername(),
                loggedInPerson.getRole().name(),
                loggedInPerson.getId()
        );

        return ResponseEntity.ok(response);
    }


    //register user
    @Operation(summary = "Register a new user", description = "Create a new user account with the provided details.")
    @ApiResponses({
        @ApiResponse(responseCode = "201", description = "User created"),
        @ApiResponse(responseCode = "400", description = "Invalid input")
    })
    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@Valid @RequestBody PersonDTO personDTO) {
        UUID id = personService.register(personDTO);
        URI location = ServletUriComponentsBuilder
                .fromCurrentContextPath()
                .path("/people/{id}")
                .buildAndExpand(id)
                .toUri();
        return ResponseEntity.status(201).body(Map.of("id", id.toString()));
    }


}
