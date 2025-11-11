package com.example.demo.services;


import com.example.demo.dtos.PersonDTO;
import com.example.demo.dtos.PersonDetailsDTO;
import com.example.demo.dtos.builders.PersonBuilder;
import com.example.demo.entities.Person;
import com.example.demo.entities.Role;
import com.example.demo.handlers.exceptions.model.ResourceNotFoundException;
import com.example.demo.repositories.PersonRepository;
import com.example.demo.dtos.LoginDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class PersonService {
    private static final Logger LOGGER = LoggerFactory.getLogger(PersonService.class);
    private final PersonRepository personRepository;

    @Autowired
    public PersonService(PersonRepository personRepository) {
        this.personRepository = personRepository;
    }

    public List<PersonDTO> findPersons() {
        List<Person> personList = personRepository.findAll();
        return personList.stream()
                .map(PersonBuilder::toPersonDTO)
                .collect(Collectors.toList());
    }

    public PersonDetailsDTO findPersonById(UUID id) {
        Optional<Person> prosumerOptional = personRepository.findById(id);
        if (!prosumerOptional.isPresent()) {
            LOGGER.error("Person with id {} was not found in db", id);
            throw new ResourceNotFoundException(Person.class.getSimpleName() + " with id: " + id);
        }
        return PersonBuilder.toPersonDetailsDTO(prosumerOptional.get());
    }

    // create a new person as admin -> name, age, address, and username derived from provided email
    public UUID insert(PersonDetailsDTO personDetailsDTO) {
        Person person = PersonBuilder.toEntity(personDetailsDTO);

        String desiredUsername = personDetailsDTO.getEmail();
        if (desiredUsername == null || desiredUsername.isBlank()) {
            long count = personRepository.count() + 1;
            desiredUsername = "user" + count;
        }

        Optional<Person> existing = personRepository.findByUsername(desiredUsername);
        if (existing.isPresent()) {
            LOGGER.error("Username {} is already taken (admin create)", desiredUsername);
            throw new ResourceNotFoundException("Username is already taken!");
        }

        String dummyPassword = "1234";

        person.setUsername(desiredUsername);
        person.setPassword(dummyPassword);
        person.setRole(Role.USER);

        person = personRepository.save(person);
        LOGGER.debug("Person with id {} was inserted in db. Temp credentials are: {} / {}", person.getId(), desiredUsername, dummyPassword);
        return person.getId();
    }

    // delete a person by id
    public void delete(UUID id) {
        Optional<Person> personOptional = personRepository.findById(id);
        if (personOptional.isEmpty()) {
            LOGGER.error("Person with id {} was not found in db", id);
            throw new ResourceNotFoundException(Person.class.getSimpleName() + " with id: " + id);
        }
        personRepository.deleteById(id);
        LOGGER.debug("Person with id {} was deleted from db", id);
    }

    // update a person by id
    public void update(UUID id, PersonDetailsDTO personDTO) {
        Optional<Person> personOptional = personRepository.findById(id);
        if (personOptional.isEmpty()) {
            LOGGER.error("Person with id {} was not found in db", id);
            throw new ResourceNotFoundException(Person.class.getSimpleName() + " with id: " + id);
        }
        Person person = personOptional.get();
        person.setUsername(personDTO.getEmail());
        person.setName(personDTO.getName());
        person.setAddress(personDTO.getAddress());
        person.setAge(personDTO.getAge());
        personRepository.save(person);
        LOGGER.debug("Person with id {} was updated in db", id);
    }

    // login with username and password
    public PersonDTO login(LoginDTO loginDTO) {
        Optional<Person> personOptional = personRepository.findByUsernameAndPassword(
                loginDTO.getUsername(), loginDTO.getPassword()
        );

        if (personOptional.isEmpty()) {
            LOGGER.error("Invalid credentials for username {}", loginDTO.getUsername());
            throw new ResourceNotFoundException("Invalid username or password!");
        }

        Person person = personOptional.get();
        return PersonBuilder.toPersonDTO(person);
    }

    // user registers
    public UUID register(PersonDTO personDTO) {
        Optional<Person> existingPerson = personRepository.findByUsername(personDTO.getUsername());
        if(existingPerson.isPresent()) {
            LOGGER.error("Username {} is already taken", personDTO.getUsername());
            throw new ResourceNotFoundException("Username is already taken!");
        }

        Person person = PersonBuilder.toEntity(personDTO);
        person.setRole(Role.USER);

        person = personRepository.save(person);
        LOGGER.debug("Person with id {} was registered in db", person.getId());

        return person.getId();
    }

    // find address by user -> used to assign address to device
    public PersonDetailsDTO findAddressByUserId(UUID id) {
        Optional<Person> personOptional = personRepository.findById(id);
        if (personOptional.isEmpty()) {
            LOGGER.error("Person with id {} was not found in db", id);
            throw new ResourceNotFoundException(Person.class.getSimpleName() + " with id: " + id);
        }

        PersonDetailsDTO dto = PersonBuilder.toPersonDetailsDTO(personOptional.get());
        return dto;
    }

    public PersonDetailsDTO findByUsername(String username) {
        Optional<Person> personOptional = personRepository.findByUsername(username);
        if (personOptional.isEmpty()) {
            LOGGER.error("Person with username {} was not found in db", username);
            throw new ResourceNotFoundException(Person.class.getSimpleName() + " with username: " + username);
        }
        return PersonBuilder.toPersonDetailsDTO(personOptional.get());
    }

    public void updateByUsername(String username, com.example.demo.dtos.PersonSelfUpdateDTO personDTO) {
        Optional<Person> personOptional = personRepository.findByUsername(username);
        if (personOptional.isEmpty()) {
            LOGGER.error("Person with username {} was not found in db", username);
            throw new ResourceNotFoundException(Person.class.getSimpleName() + " with username: " + username);
        }

        Person person = personOptional.get();
        if (personDTO.getAddress() != null) {
            person.setAddress(personDTO.getAddress());
        }
        if (personDTO.getName() != null) {
            person.setName(personDTO.getName());
        }
        if (personDTO.getAge() != null) {
            person.setAge(personDTO.getAge());
        }
        personRepository.save(person);
        LOGGER.debug("Person with username {} was updated in db (self-service)", username);
    }

    public void changePasswordByUsername(String username, com.example.demo.dtos.PersonChangePasswordDTO dto) {
        Optional<Person> personOptional = personRepository.findByUsername(username);
        if (personOptional.isEmpty()) {
            LOGGER.error("Person with username {} was not found in db", username);
            throw new ResourceNotFoundException(Person.class.getSimpleName() + " with username: " + username);
        }

        Person person = personOptional.get();
        if (!person.getPassword().equals(dto.getCurrentPassword())) {
            LOGGER.error("Invalid current password for username {}", username);
            throw new ResourceNotFoundException("Invalid current password!");
        }

        person.setPassword(dto.getNewPassword());
        personRepository.save(person);
        LOGGER.debug("Person with username {} changed password", username);
    }

}
