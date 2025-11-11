package com.example.demo.dtos;

import java.time.LocalDateTime;
import java.util.UUID;

public class DeviceDTO {

    private UUID id;
    private String name;
    private String description;
    private String address;
    private Double maxConsumption;
    private LocalDateTime dateAdded;
    private UUID userId;

    public DeviceDTO() {
    }

    public DeviceDTO(UUID id, String name, String description, String address, Double maxConsumption,
                     LocalDateTime dateAdded, UUID userId) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.address = address;
        this.maxConsumption = maxConsumption;
        this.dateAdded = dateAdded;
        this.userId = userId;
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public Double getMaxConsumption() {
        return maxConsumption;
    }

    public void setMaxConsumption(Double maxConsumption) {
        this.maxConsumption = maxConsumption;
    }

    public LocalDateTime getDateAdded() {
        return dateAdded;
    }

    public void setDateAdded(LocalDateTime dateAdded) {
        this.dateAdded = dateAdded;
    }

    public UUID getUserId() {
        return userId;
    }

    public void setUserId(UUID userId) {
        this.userId = userId;
    }
}
