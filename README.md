# MediFind – Medicine Availability & Reservation Platform

**MediFind** is a full-stack web application designed to simplify medicine discovery and availability checking by connecting customers with pharmacies through a centralized platform.

The application allows users to search for medicines, explore pharmacy information, check medicine availability, and reserve medicines online. It also provides pharmacy-related functionality to manage medicine inventory and handle customer reservations.

MediFind aims to reduce the time and effort involved in finding medicines by providing a convenient digital platform for customers and pharmacies.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [User Roles](#user-roles)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Database Design](#database-design)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Security](#security)
- [Future Enhancements](#future-enhancements)

---

## Project Overview

Finding a particular medicine at a nearby pharmacy can sometimes be difficult and time-consuming. Customers may need to visit multiple medical stores to check availability.

MediFind addresses this problem by providing a centralized platform where:

- Customers can discover available medicines.
- Users can search medicines by name and city.
- Medicine information, pricing, stock quantities, and pharmacy details can be viewed.
- Customers can reserve medicines online.
- Users can view their reservation history and cancel reservations.
- Pharmacies can register and manage their medicine inventory.

The application follows a frontend-backend architecture, with a React-based user interface communicating with RESTful APIs developed using Spring Boot. MySQL is used to store application data.

## Key Features

### 1. User Authentication and Registration
- New users can create an account.
- Existing users can securely log in.
- Pharmacy accounts have a separate registration endpoint.
- JWT-based authentication is implemented.
- Authenticated users can access protected application features.

### 2. Medicine Discovery and Search
- View medicines available on the platform.
- Search medicines by name.
- Search medicines by city.
- View medicine descriptions and manufacturer information.
- Check medicine prices and available stock quantities.
- View associated pharmacy information.

### 3. Medicine Management
- Add new medicines to pharmacy inventory.
- Retrieve medicine details.
- Update existing medicine information.
- Delete medicines from inventory.
- View medicines managed by a pharmacy.
- Track medicine quantities and expiry dates.

### 4. Pharmacy Management
- Register pharmacy information.
- Store pharmacy details such as name, address, city, state, and license number.
- View registered pharmacies.
- Retrieve individual pharmacy information.

### 5. Medicine Reservation
- Reserve medicines based on available stock.
- Specify the required quantity.
- View personal reservation history.
- Cancel existing reservations.
- Maintain reservation statuses such as:
  - RESERVED
  - CANCELLED
  - COMPLETED

### 6. User Interface
- Modern and responsive web interface.
- Dedicated registration and login pages.
- Medicine discovery and search interface.
- Individual medicine details.
- Pharmacy dashboard.
- Reservation history.
- Navigation between application modules.

---

## User Roles

MediFind supports the following user roles in its backend:

| Role | Description |
|---|---|
| USER | Customers who discover and reserve medicines. |
| PHARMACY | Pharmacy accounts that manage medicine inventory and pharmacy information. |
| ADMIN | Administrative role represented in the application data model. |

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js 19 | Building the user interface |
| JavaScript | Application functionality |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| React Router DOM | Client-side navigation |
| Axios | REST API communication |
| Vite | Frontend development and build tool |

### Backend

| Technology | Purpose |
|---|---|
| Java 25 | Backend programming language |
| Spring Boot 4.1.1 | Backend application framework |
| Spring Web MVC | REST API development |
| Spring Data JPA | Database operations |
| Hibernate | ORM and entity management |
| Spring Security | Application security |
| JWT | Token-based authentication |
| BCrypt | Password hashing |
| Maven | Dependency and build management |
| Lombok | Reducing boilerplate code |

### Database

| Technology | Purpose |
|---|---|
| MySQL 8 | Relational database |
| MySQL Connector/J | Java-to-MySQL connectivity |

### Development Tools

- Visual Studio Code
- Eclipse IDE
- MySQL Workbench
- Postman
- Git and GitHub

---

## System Architecture

MediFind follows a three-layer full-stack architecture.

```text
              MEDIFIND APPLICATION
                       |
          +------------+------------+
          |                         |
     FRONTEND                    BACKEND
          |                         |
     React.js                  Spring Boot
       + Vite                       |
          |                  RESTful APIs
       Axios                        |
          |                         |
          +---------- HTTP --------+
                       |
                 Spring Security
                       |
                 JWT Validation
                       |
                 Service Layer
                       |
                Repository Layer
                       |
                  Spring Data JPA
                       |
                    MySQL
                   Database
```

### Architecture Components

**Frontend Layer**

The React application provides the user interface and communicates with backend APIs using Axios.

**Controller Layer**

Spring Boot REST controllers receive HTTP requests and return appropriate responses.

**Service Layer**

Contains the application logic for user authentication, medicine management, pharmacy operations, and reservations.

**Repository Layer**

Uses Spring Data JPA to communicate with the MySQL database.

**Database Layer**

Stores user accounts, pharmacy information, medicine inventory, and reservation records.

---

## Project Structure

```text
MediFind/
│
├── medicine-frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── Pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Medicines.jsx
│   │   │   ├── MedicineDetails.jsx
│   │   │   ├── PharmacyDashboard.jsx
│   │   │   └── ReservationHistory.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── medicine-app/
│   │
│   ├── src/main/java/com/medicine/medicine_app/
│   │   │
│   │   ├── config/
│   │   │   └── SecurityConfig.java
│   │   │
│   │   ├── controller/
│   │   │   ├── AuthController.java
│   │   │   ├── MedicineController.java
│   │   │   ├── PharmacyController.java
│   │   │   └── ReservationController.java
│   │   │
│   │   ├── dto/
│   │   │
│   │   ├── entity/
│   │   │
│   │   ├── exceptionn/
│   │   │
│   │   ├── repository/
│   │   │
│   │   ├── security/
│   │   │
│   │   ├── service/
│   │   │
│   │   └── MedicineAppApplication.java
│   │
│   ├── src/main/resources/
│   │   └── application.properties
│   │
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
│
├── backupdb.sql
└── README.md
```

---

## Database Design

MediFind uses MySQL as its relational database.

The database name used in the supplied SQL backup is:

`medicine_app`

The database contains four primary tables.

### 1. Users

Stores registered user and pharmacy account information.

| Column | Description |
|---|---|
| id | Unique user identifier |
| name | User name |
| email | User email address |
| password | Encrypted password hash |
| phone | Contact number |
| role | USER, PHARMACY, or ADMIN |

### 2. Pharmacies

Stores registered pharmacy information.

| Column | Description |
|---|---|
| id | Unique pharmacy identifier |
| pharmacy_name | Pharmacy name |
| license_number | Pharmacy license number |
| address | Pharmacy address |
| city | City |
| state | State |
| pincode | Postal code |
| user_id | Associated pharmacy account |

### 3. Medicines

Stores medicine information and inventory details.

| Column | Description |
|---|---|
| id | Unique medicine identifier |
| name | Medicine name |
| description | Medicine description |
| manufacturer | Manufacturer name |
| price | Medicine price |
| quantity | Available stock |
| expiry_date | Medicine expiry date |
| pharmacy_id | Associated pharmacy |

### 4. Reservations

Stores medicine reservation information.

| Column | Description |
|---|---|
| id | Unique reservation identifier |
| quantity | Reserved quantity |
| reservation_date | Reservation date and time |
| status | Reservation status |
| medicine_id | Associated medicine |
| user_id | Associated user |

### Database Relationships

- One pharmacy account is associated with its pharmacy information.
- A pharmacy can manage multiple medicines.
- A user can create multiple reservations.
- Each reservation references a medicine.
- Foreign key relationships maintain data consistency.

---

## Getting Started

Follow these instructions to set up and run MediFind on your local machine.

### Prerequisites

Install the following software:

- Java JDK 25
- Node.js and npm
- MySQL Server 8
- MySQL Workbench (recommended)
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate into the project:

```bash
cd MediFind
```

### 2. Set Up the MySQL Database

1. Start your MySQL server.
2. Open MySQL Workbench.
3. Create a database named `medicine_app`.

```sql
CREATE DATABASE medicine_app;
```

4. Open the supplied `backupdb.sql` file.
5. Execute the SQL script in MySQL Workbench.

This will create the required tables and import the sample records included in the backup.

**Note:** The supplied SQL backup contains sample account and reservation data. Review and anonymize personal data before publishing the database dump in a public repository.

### 3. Configure the Backend

Navigate to:

```text
medicine-app/src/main/resources/application.properties
```

Configure your MySQL connection and JWT settings.

Example configuration:

```properties
spring.application.name=medicine-app

spring.datasource.url=jdbc:mysql://localhost:3306/medicine_app
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=8080

jwt.secret=YOUR_BASE64_ENCODED_SECRET
jwt.expiration=86400000
```

Replace the database credentials with your local MySQL credentials.

Generate a secure Base64-encoded JWT secret and keep it outside source control in production.

### 4. Run the Backend

Open a terminal and navigate to the backend folder:

```bash
cd medicine-app
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

On Linux or macOS:

```bash
./mvnw spring-boot:run
```

The Spring Boot application will start on:

```text
http://localhost:8080
```

### 5. Configure the Frontend

Open:

```text
medicine-frontend/src/services/api.js
```

For local development, configure the Axios base URL as:

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
```

### 6. Run the Frontend

Open another terminal and navigate to the frontend folder:

```bash
cd medicine-frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

Open this URL in your browser to access MediFind.

---

## API Endpoints

The backend exposes RESTful APIs under the `/api` base path.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/register/pharmacy` | Register a pharmacy account |
| POST | `/api/auth/login` | Authenticate and generate JWT |

### Medicine APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/medicines` | Retrieve all medicines |
| GET | `/api/medicines/{id}` | Retrieve medicine by ID |
| GET | `/api/medicines/search` | Search medicines |
| GET | `/api/medicines/my-medicines` | Retrieve pharmacy medicines |
| POST | `/api/medicines` | Add a medicine |
| PUT | `/api/medicines/{id}` | Update medicine information |
| DELETE | `/api/medicines/{id}` | Delete a medicine |

### Pharmacy APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/pharmacies` | Register pharmacy information |
| GET | `/api/pharmacies` | Retrieve registered pharmacies |
| GET | `/api/pharmacies/{id}` | Retrieve pharmacy by ID |

### Reservation APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reservations` | Create a medicine reservation |
| GET | `/api/reservations/my-reservations` | Retrieve personal reservations |
| PUT | `/api/reservations/{id}/cancel` | Cancel a reservation |

**Note:** Protected endpoints require a valid JWT access token in the Authorization header.

```http
Authorization: Bearer <your_access_token>
```

---

## Security

Security is an important part of the MediFind backend.

The application implements:

- Spring Security for request authentication and authorization.
- JSON Web Tokens (JWT) for stateless authentication.
- BCrypt password hashing to protect user passwords.
- JWT authentication filters for validating incoming requests.
- Protected REST endpoints for authenticated operations.
- Exception handling for application errors.

The frontend stores the authentication token and automatically attaches it to API requests using an Axios request interceptor.

---

## Future Enhancements

Potential improvements for future versions include:

- Location-based pharmacy discovery.
- Advanced medicine filtering and sorting.
- Online payment integration.
- Email and SMS reservation notifications.
- Medicine expiry alerts for pharmacies.
- Advanced pharmacy inventory analytics.
- Dedicated administrative dashboard.
- Improved reservation tracking and order management.
- Automated testing and API documentation using Swagger/OpenAPI.

---

## Conclusion

MediFind demonstrates the development of a full-stack healthcare application by integrating modern frontend technologies with a Java-based backend and relational database.

The project brings together user authentication, medicine discovery, pharmacy management, inventory operations, and medicine reservations into a centralized platform.

Through this project, the implementation demonstrates practical experience with React.js, Java, Spring Boot, RESTful APIs, Spring Security, JWT authentication, Spring Data JPA, and MySQL.

**MediFind – Making Medicine Discovery and Reservations Simpler.**
