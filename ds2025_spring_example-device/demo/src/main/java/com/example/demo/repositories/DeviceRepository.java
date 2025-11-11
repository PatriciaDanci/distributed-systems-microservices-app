package com.example.demo.repositories;

import com.example.demo.entities.Device;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface DeviceRepository extends JpaRepository<Device, UUID> {

    // Find all devices assigned to a specific user
    List<Device> findByUserId(UUID userId);

    // Optional: find devices by name (for searching/filtering)
    List<Device> findByNameContainingIgnoreCase(String name);
}
