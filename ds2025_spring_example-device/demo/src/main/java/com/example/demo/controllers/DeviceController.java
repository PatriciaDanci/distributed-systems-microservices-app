package com.example.demo.controllers;

import com.example.demo.dtos.DeviceDTO;
import com.example.demo.services.DeviceService;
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

import java.net.URI;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/devices")
@CrossOrigin(origins = "http://localhost:3000")
@Validated
@Tag(name = "Device Management", description = "CRUD operations and user-device assignment")
public class DeviceController {

    private final DeviceService deviceService;

    public DeviceController(DeviceService deviceService) {
        this.deviceService = deviceService;
    }

    @Operation(summary = "Retrieve all devices", description = "Returns a list of all devices in the system.")
    @ApiResponse(responseCode = "200", description = "List of devices successfully retrieved",
            content = @Content(mediaType = "application/json",
                    schema = @Schema(implementation = DeviceDTO.class)))
    @GetMapping
    public ResponseEntity<List<DeviceDTO>> getDevices() {
        return ResponseEntity.ok(deviceService.findDevices());
    }

    @Operation(summary = "Get devices by user ID", description = "Fetch all devices assigned to a specific user.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Devices retrieved successfully",
                    content = @Content(mediaType = "application/json",
                            schema = @Schema(implementation = DeviceDTO.class))),
            @ApiResponse(responseCode = "404", description = "User not found or has no devices")
    })
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<DeviceDTO>> getDevicesByUserId(
            @Parameter(description = "UUID of the user") @PathVariable UUID userId) {
        return ResponseEntity.ok(deviceService.findDevicesByUserId(userId));
    }

    @Operation(summary = "Get device by ID", description = "Fetch detailed information for a specific device.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Device found",
                    content = @Content(mediaType = "application/json",
                            schema = @Schema(implementation = DeviceDTO.class))),
            @ApiResponse(responseCode = "404", description = "Device not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<DeviceDTO> getDeviceById(
            @Parameter(description = "UUID of the device") @PathVariable UUID id) {
        return ResponseEntity.ok(deviceService.findDeviceById(id));
    }

    @Operation(summary = "Create a new device", description = "Registers a new device with provided details.")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Device created successfully"),
            @ApiResponse(responseCode = "400", description = "Invalid input data")
    })
    @PostMapping
    public ResponseEntity<Map<String, String>> createDevice(
            @Parameter(description = "Device details to be created") @Valid @RequestBody DeviceDTO deviceDTO) {
        UUID id = deviceService.insert(deviceDTO);
        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(id)
                .toUri();

        return ResponseEntity.created(location)
                .body(Map.of("id", id.toString()));
    }

    @Operation(summary = "Update an existing device", description = "Updates device information such as name, address, description, etc.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Device updated successfully"),
            @ApiResponse(responseCode = "404", description = "Device not found")
    })
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, String>> updateDevice(
            @Parameter(description = "UUID of the device to update") @PathVariable UUID id,
            @Valid @RequestBody DeviceDTO deviceDTO) {
        deviceService.update(id, deviceDTO);
        return ResponseEntity.ok(Map.of(
                "message", "Device updated successfully",
                "id", id.toString()
        ));
    }

    @Operation(summary = "Delete a device", description = "Deletes a specific device by ID.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Device deleted successfully"),
            @ApiResponse(responseCode = "404", description = "Device not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteDevice(
            @Parameter(description = "UUID of the device to delete") @PathVariable UUID id) {
        deviceService.delete(id);
        return ResponseEntity.ok(Map.of(
                "message", "Device deleted successfully",
                "id", id.toString()
        ));
    }

    @Operation(summary = "Assign device to user",
            description = "Assigns a device to a user by their IDs. Fetches the user’s address from the user service.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Device assigned to user successfully"),
            @ApiResponse(responseCode = "404", description = "Device or user not found"),
            @ApiResponse(responseCode = "401", description = "Unauthorized (missing or invalid token)")
    })
    @PutMapping("/{deviceId}/assign/{userId}")
    public ResponseEntity<Map<String, String>> assignDeviceToUser(
            @Parameter(description = "UUID of the device to assign") @PathVariable UUID deviceId,
            @Parameter(description = "UUID of the user to assign the device to") @PathVariable UUID userId,
            @Parameter(description = "Bearer token for authorization") @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.substring(7);
        deviceService.assignDeviceToUser(deviceId, userId, token);
        return ResponseEntity.ok(Map.of(
                "message", "Device assigned to user successfully",
                "deviceId", deviceId.toString(),
                "userId", userId.toString()
        ));
    }

        @DeleteMapping("/{deviceId}/assign")
        public ResponseEntity<Map<String, String>> unassignDevice(
                        @Parameter(description = "UUID of the device to unassign") @PathVariable UUID deviceId
        ) {
                deviceService.unassignDevice(deviceId);
                return ResponseEntity.ok(Map.of(
                                "message", "Device unassigned successfully",
                                "deviceId", deviceId.toString()
                ));
        }
}
