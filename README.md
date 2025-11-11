# Smart Device Monitoring Platform – Distributed Systems Project

## Overview
This project implements a distributed system composed of multiple microservices: a **Person** (User Management) service, a **Device** (Smart Device Management) service, and a **React Frontend**.  
All components are containerized using **Docker Compose** and routed through **Traefik** for service discovery and load balancing.

The system demonstrates inter-service communication, JWT-based authentication, RESTful APIs, and modular architecture principles for scalable distributed systems.

---

## System Architecture

```
                  Traefik Reverse Proxy
                           │
  ┌─────────────────────────────────────────────────────┐
  │                                                     │
  │  ┌──────────────┐   ┌────────────────┐   ┌────────────────┐
  │  │ React Front  │   │ Person Service │   │ Device Service │
  │  │ (Nginx)      │   │ Spring Boot    │   │ Spring Boot    │
  │  │ Port: 80     │   │ Port: 8081     │   │ Port: 8082     │
  │  └──────────────┘   └────────────────┘   └────────────────┘
  │                                                     │
  └─────────────────────────────────────────────────────┘
```

---

## Technologies Used

| Component | Technology |
|------------|-------------|
| Frontend | React.js, React Router, CSS Modules |
| Backend (User) | Spring Boot, Spring Security, JPA, MySQL, JWT |
| Backend (Device) | Spring Boot, JPA, MySQL, RestTemplate |
| Documentation | Swagger (springdoc-openapi) |
| Orchestration | Docker Compose |
| Reverse Proxy | Traefik v3 |
| Database | MySQL (one per service) |

---

## Docker Setup

### Containers

| Container | Description | Port |
|------------|-------------|------|
| nginx | Serves the React frontend | 80 |
| db-people | MySQL database for Person service | 3007:3306 |
| spring-demo-people | User microservice (Spring Boot) | 8081:8080 |
| db-device | MySQL database for Device service | 3008:3306 |
| spring-demo-device | Device microservice (Spring Boot) | 8082:8081 |
| traefik | Reverse proxy and dashboard | 80 / 8080 |
| proxy-network | Shared bridge network | — |

---

### docker-compose.yml Summary
The main compose file defines:
- Independent containers for each microservice and database.
- Shared bridge network for inter-service communication.
- Environment variables for database connection and inter-service URLs.
- Traefik setup for routing.

---

### Traefik path.yml Summary

| Route | Description | Forwards To |
|--------|--------------|-------------|
| `/api-user/...` | Routes user API requests | spring-demo-people:8080 |
| `/api-device/...` | Routes device API requests | spring-demo-device:8081 |
| `/` | Routes frontend requests | nginx:80 |

---

## Microservices Overview

### Person Microservice
Manages user accounts, registration, login, profile updates, and authentication.

**Key Endpoints**

| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | `/people` | Retrieve all users |
| POST | `/people` | Create new user |
| GET | `/people/{id}` | Retrieve user by ID |
| DELETE | `/people/{id}` | Delete user |
| PUT | `/people/{id}` | Update user |
| GET | `/people/me` | Get logged-in user details |
| PUT | `/people/me` | Update own profile |
| PUT | `/people/me/password` | Change password |

**Swagger UI**  
[http://localhost:8081/swagger-ui/index.html](http://localhost:8081/swagger-ui/index.html)

---

### Device Microservice
Manages smart devices and assigns them to users by retrieving their address from the Person service.

**Key Endpoints**

| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | `/devices` | Retrieve all devices |
| GET | `/devices/{id}` | Get device by ID |
| POST | `/devices` | Create new device |
| PUT | `/devices/{id}` | Update device |
| DELETE | `/devices/{id}` | Delete device |
| PUT | `/devices/{deviceId}/assign/{userId}` | Assign device to a user |
| DELETE | `/devices/{deviceId}/assign` | Unassign device |
| GET | `/devices/user/{userId}` | Get devices assigned to a user |

**Swagger UI**  
[http://localhost:8082/swagger-ui/index.html](http://localhost:8082/swagger-ui/index.html)

---

## Frontend Overview

The React frontend provides authentication, navigation, and role-based access to system features.  
Routes are protected depending on user roles and authentication status.

**Main Routes**

| Path | Component | Role |
|------|------------|------|
| `/login` | Login page | All |
| `/register` | Register page | All |
| `/home` | Main dashboard | Authenticated |
| `/person` | Manage users | Admin |
| `/devices` | Manage devices | Admin |
| `/mydevices` | View user’s devices | User |
| `/myaccount` | Manage own account | User |

**Authentication Logic**
- JWT stored in `sessionStorage`
- `isAuthenticated()` verifies login state
- Unauthorized users are redirected to `/login`

---

## Inter-Service Communication

The **Device Service** communicates with the **Person Service** to fetch user address data when assigning devices.

```java
String url = userServiceUrl + "/people/" + userId + "/address";
HttpHeaders headers = new HttpHeaders();
headers.set("Authorization", "Bearer " + token);
ResponseEntity<Map> response = restTemplate.exchange(
    url, HttpMethod.GET, new HttpEntity<>(headers), Map.class
);
```

Configured in Docker via:
```
USER_SERVICE_URL=http://spring-demo-people:8080
```

---

## Running the Application

### 1. Build and start all containers
```bash
docker compose build --no-cache
docker compose up -d
```

### 2. Check container status
```bash
docker ps
```

### 3. Access the system

| Component | URL |
|------------|------|
| Frontend | http://localhost |
| Traefik Dashboard | http://localhost:8080/dashboard/ |
| Person API (Swagger) | http://localhost:8081/swagger-ui/index.html |
| Device API (Swagger) | http://localhost:8082/swagger-ui/index.html |

### 4. Stop all containers
```bash
docker compose down
```

---

## Network Communication Summary

| Source | Target | Type |
|--------|--------|------|
| Frontend | Person API (`/api-user`) | REST |
| Frontend | Device API (`/api-device`) | REST |
| Device Service | Person Service | REST (address lookup) |
| Traefik | All services | Reverse proxy routing |

---

## Swagger Integration

Both microservices include **springdoc-openapi** for automatic API documentation.

```xml
<dependency>
  <groupId>org.springdoc</groupId>
  <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
  <version>2.5.0</version>
</dependency>
```

Swagger UIs:
- Person: `http://localhost:8081/swagger-ui/index.html`
- Device: `http://localhost:8082/swagger-ui/index.html`

---

## Author
**Danci Patricia Ioana**  
Technical University of Cluj-Napoca  
Distributed Systems – 2025
