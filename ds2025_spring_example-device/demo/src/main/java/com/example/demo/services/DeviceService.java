package com.example.demo.services;

import com.example.demo.dtos.builders.DeviceBuilder;
import com.example.demo.dtos.DeviceDTO;
import com.example.demo.entities.Device;
import com.example.demo.repositories.DeviceRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class DeviceService {

    private final DeviceRepository deviceRepository;
    private final RestTemplate restTemplate;

    @Value("${user.service.url}")
    private String userServiceUrl;

    public DeviceService(DeviceRepository deviceRepository, RestTemplate restTemplate) {
        this.deviceRepository = deviceRepository;
        this.restTemplate = restTemplate;
    }

    public List<DeviceDTO> findDevices() {
        return deviceRepository.findAll().stream()
                .map(DeviceBuilder::toDeviceDTO)
                .collect(Collectors.toList());
    }

    public List<DeviceDTO> findDevicesByUserId(UUID userId) {
        return deviceRepository.findByUserId(userId).stream()
                .map(DeviceBuilder::toDeviceDTO)
                .collect(Collectors.toList());
    }

    public DeviceDTO findDeviceById(UUID id) {
        Device device = deviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found with id: " + id));
        return DeviceBuilder.toDeviceDTO(device);
    }

    public UUID insert(DeviceDTO deviceDTO) {
        Device device = DeviceBuilder.toEntity(deviceDTO);
        device.setId(null);
        device.setDateAdded(LocalDateTime.now());
        deviceRepository.save(device);
        return device.getId();
    }

    public void update(UUID id, DeviceDTO deviceDTO) {
        Device device = deviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found with id: " + id));

        device.setName(deviceDTO.getName());
        device.setDescription(deviceDTO.getDescription());
        if (deviceDTO.getAddress() != null) {
            device.setAddress(deviceDTO.getAddress());
        }
        device.setMaxConsumption(deviceDTO.getMaxConsumption());
        if (deviceDTO.getUserId() != null) {
            device.setUserId(deviceDTO.getUserId());
        }
        deviceRepository.save(device);
    }

    public void delete(UUID id) {
        if (!deviceRepository.existsById(id)) {
            throw new RuntimeException("Device not found with id: " + id);
        }
        deviceRepository.deleteById(id);
    }

    public void assignDeviceToUser(UUID deviceId, UUID userId, String token) {
        Device device = deviceRepository.findById(deviceId)
                .orElseThrow(() -> new RuntimeException("Device not found with id: " + deviceId));

        String url = userServiceUrl + "/people/" + userId + "/address";
        
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + token);
        HttpEntity<String> entity = new HttpEntity<>(headers);

        try {
            ResponseEntity<Map> response = restTemplate.exchange(
                url, 
                HttpMethod.GET, 
                entity, 
                Map.class
            );
            
            Map<?, ?> body = response.getBody();

            if (body == null || !body.containsKey("address")) {
                throw new RuntimeException("Could not retrieve address for user " + userId);
            }

            String address = (String) body.get("address");

            device.setUserId(userId);
            device.setAddress(address);
            deviceRepository.save(device);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch user address from user service: " + e.getMessage(), e);
        }
    }

    public void unassignDevice(UUID deviceId) {
        Device device = deviceRepository.findById(deviceId)
                .orElseThrow(() -> new RuntimeException("Device not found with id: " + deviceId));

        device.setUserId(null);
        device.setAddress(null);
        deviceRepository.save(device);
    }
}
