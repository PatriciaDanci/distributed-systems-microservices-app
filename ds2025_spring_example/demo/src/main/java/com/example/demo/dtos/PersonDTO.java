package com.example.demo.dtos;

import java.util.Objects;
import java.util.UUID;
import com.example.demo.entities.Role;

public class PersonDTO {
    private UUID id;
    private String name;
    private int age;
    private String username;
    private String password;
    private Role role;
    private String address;

    public PersonDTO() {}
    public PersonDTO(UUID id, String name, int age, String address, String username, String password, Role role) {
        this.id = id; this.name = name; this.age = age; this.username = username; this.password = password; this.role = role; this.address = address;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        PersonDTO that = (PersonDTO) o;
        return age == that.age && Objects.equals(name, that.name);
    }
    @Override public int hashCode() { return Objects.hash(name, age); }
}
