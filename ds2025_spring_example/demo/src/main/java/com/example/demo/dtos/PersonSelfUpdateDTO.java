package com.example.demo.dtos;

import com.example.demo.dtos.validators.annotation.AgeLimit;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class PersonSelfUpdateDTO {

    // Optional fields for self-update. Clients can send one or both.
    @AgeLimit(value = 18)
    private Integer age;

    private String address;

    @NotBlank(message = "name cannot be blank")
    private String name;

    public PersonSelfUpdateDTO() {
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
