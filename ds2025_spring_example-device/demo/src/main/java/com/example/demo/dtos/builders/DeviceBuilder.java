package com.example.demo.dtos.builders;

import com.example.demo.dtos.DeviceDTO;
import com.example.demo.entities.Device;

public class DeviceBuilder {

    private DeviceBuilder() {
    }

    public static DeviceDTO toDeviceDTO(Device device) {
        if (device == null) {
            return null;
        }

        return new DeviceDTO(
                device.getId(),
                device.getName(),
                device.getDescription(),
                device.getAddress(),
                device.getMaxConsumption(),
                device.getDateAdded(),
                device.getUserId()
        );
    }

    public static Device toEntity(DeviceDTO deviceDTO) {
        if (deviceDTO == null) {
            return null;
        }

        Device device = new Device();
        device.setId(deviceDTO.getId());
        device.setName(deviceDTO.getName());
        device.setDescription(deviceDTO.getDescription());
        device.setAddress(deviceDTO.getAddress());
        device.setMaxConsumption(deviceDTO.getMaxConsumption());
        device.setDateAdded(deviceDTO.getDateAdded());
        device.setUserId(deviceDTO.getUserId());

        return device;
    }
}
