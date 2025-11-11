package com.example.demo.controllers;

import com.example.demo.dtos.PersonDTO;
import com.example.demo.dtos.PersonDetailsDTO;
import com.example.demo.dtos.PersonSelfUpdateDTO;
import com.example.demo.services.PersonService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import org.springframework.security.core.Authentication;

import com.example.demo.entities.Person;

import java.net.URI;
import java.util.*;

@RestController
@RequestMapping("/people")
@CrossOrigin(origins = "http://localhost:3000")
@Validated
@Tag(name = "User Management", description = "Operations related to users (CRUD, details, and address)")
public class PersonController {

    private final PersonService personService;

    public PersonController(PersonService personService) {
        this.personService = personService;
    }

    @Operation(summary = "Retrieve all users", description = "Returns a list of all registered people in the system.")
    @ApiResponse(responseCode = "200", description = "List of users successfully retrieved",
            content = @Content(mediaType = "application/json",
                    schema = @Schema(implementation = PersonDTO.class)))
    @GetMapping
    public ResponseEntity<List<PersonDTO>> getPeople() {
        return ResponseEntity.ok(personService.findPersons());
    }

    @Operation(summary = "Create a new user", description = "Creates a new user with provided details.")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "User created successfully"),
            @ApiResponse(responseCode = "400", description = "Invalid input data")
    })
    @PostMapping
    public ResponseEntity<Map<String, String>> create(
            @Parameter(description = "User details to be created") @Valid @RequestBody PersonDetailsDTO person) {
        UUID id = personService.insert(person);
        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(id)
                .toUri();

        return ResponseEntity.created(location)
                .body(Map.of("id", id.toString()));
    }

    @Operation(summary = "Get user by ID", description = "Retrieves detailed information about a specific user.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "User found",
                    content = @Content(mediaType = "application/json",
                            schema = @Schema(implementation = PersonDetailsDTO.class))),
            @ApiResponse(responseCode = "404", description = "User not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<PersonDetailsDTO> getPerson(
            @Parameter(description = "UUID of the user to retrieve") @PathVariable UUID id) {
        return ResponseEntity.ok(personService.findPersonById(id));
    }

    @Operation(summary = "Delete user by ID", description = "Deletes a specific user from the system.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "User deleted successfully"),
            @ApiResponse(responseCode = "404", description = "User not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(
            @Parameter(description = "UUID of the user to delete") @PathVariable UUID id) {
        personService.delete(id);
        return ResponseEntity.ok(Collections.singletonMap("message", "Person deleted successfully"));
    }

    @Operation(summary = "Update user by ID", description = "Updates details (name, address, age, email) for a specific user.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "User updated successfully"),
            @ApiResponse(responseCode = "404", description = "User not found")
    })
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, String>> update(
            @Parameter(description = "UUID of the user to update") @PathVariable UUID id,
            @Valid @RequestBody PersonDetailsDTO person) {
        personService.update(id, person);
        return ResponseEntity.ok(Collections.singletonMap("message", "Person updated successfully"));
    }

    @Operation(summary = "Get user's address by ID", description = "Fetches only the address information of a specific user.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Address retrieved successfully"),
            @ApiResponse(responseCode = "404", description = "User not found")
    })
    @GetMapping("/{id}/address")
    public ResponseEntity<PersonDetailsDTO> getUserAddress(
            @Parameter(description = "UUID of the user to retrieve address for") @PathVariable UUID id) {
        return ResponseEntity.ok(personService.findAddressByUserId(id));
    }

    @Operation(summary = "Get authenticated user's details", description = "Returns details for the currently authenticated user.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "User details retrieved",
                    content = @Content(mediaType = "application/json",
                                schema = @Schema(implementation = PersonDetailsDTO.class))),
            @ApiResponse(responseCode = "401", description = "Unauthorized")
    })
    @GetMapping("/me")
    public ResponseEntity<PersonDetailsDTO> getMyAccount(Authentication authentication) {
        Person current = (Person) authentication.getPrincipal();
        return ResponseEntity.ok(personService.findByUsername(current.getUsername()));
    }


    @Operation(summary = "Update authenticated user's profile", description = "Allows the authenticated user to update their own name, age and/or address (partial updates).")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "User updated successfully"),
            @ApiResponse(responseCode = "400", description = "Invalid input"),
            @ApiResponse(responseCode = "401", description = "Unauthorized")
    })
    @PutMapping("/me")
    public ResponseEntity<Map<String, String>> updateMyAccount(Authentication authentication,
                                                                   @Valid @RequestBody PersonSelfUpdateDTO person) {
        Person current = (Person) authentication.getPrincipal();
        personService.updateByUsername(current.getUsername(), person);
        return ResponseEntity.ok(Collections.singletonMap("message", "Person updated successfully"));
    }

    @Operation(summary = "Change authenticated user's password", description = "Allows the authenticated user to change their password by providing the current password and a new password.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Password changed successfully"),
            @ApiResponse(responseCode = "400", description = "Invalid input"),
            @ApiResponse(responseCode = "401", description = "Unauthorized"),
            @ApiResponse(responseCode = "404", description = "User not found or current password invalid")
    })
    @PutMapping("/me/password")
    public ResponseEntity<Map<String, String>> changeMyPassword(Authentication authentication,
                                                                             @Valid @RequestBody com.example.demo.dtos.PersonChangePasswordDTO dto) {
        Person current = (Person) authentication.getPrincipal();
        personService.changePasswordByUsername(current.getUsername(), dto);
        return ResponseEntity.ok(Collections.singletonMap("message", "Password changed successfully"));
    }
}
