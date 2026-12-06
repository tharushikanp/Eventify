# Eventify – Online Event Management System

### A Full-Stack Web Application with a Strong Focus on System Analysis & Requirements Engineering

Eventify is a full-stack Online Event Management System developed as a university-level software engineering project. The project focuses on applying **System Analysis, Requirements Engineering, System Design, Database Design, and Full-Stack Application Development** to solve real-world event management challenges.

The platform provides a centralized environment where customers can discover and book events, organizers can manage events, and administrators can control and monitor the overall system.

---

## Project Objectives

- Analyze real-world event management requirements and identify system needs.
- Design a structured and user-friendly event management solution.
- Implement role-based access for different system users.
- Develop secure and maintainable frontend and backend components.
- Design and integrate a relational database using MySQL.
- Apply software engineering principles throughout the development process.

## System Analysis & Design

A major focus of this project is understanding how a real-world event management system should operate.

### Requirements Engineering
- Identify system stakeholders: Customers, Organizers, and Administrators.
- Define Functional Requirements for each user role.
- Identify Non-Functional Requirements such as usability, security, performance, and responsiveness.
- Translate business needs into system functionalities.

### System Analysis
- Analyze existing event management workflows.
- Identify user interactions and system responsibilities.
- Define business rules and access permissions.
- Analyze event registration, booking, and management processes.

### System Design
- Design the overall system architecture.
- Separate frontend, backend, and database responsibilities.
- Design REST API communication between system components.
- Implement role-based access control.

### Database Design
- Design a relational database using MySQL.
- Structure data for users, events, bookings, and related entities.
- Establish relationships between database entities.
- Implement database integration using MySQL2.

### Software Testing & Validation
- Test authentication and authorization.
- Validate API functionality using Postman.
- Test role-based access restrictions.
- Identify and fix application errors.
- Verify responsive layouts and theme functionality.

---

## Key System Features

### Customer Module
- Browse upcoming events.
- Search, filter, and explore events.
- View detailed event information.
- Register and log in securely.
- Book event tickets.
- View and manage bookings.
- Access QR code tickets.

### Organizer Module
- Create new events.
- Upload event images.
- Update and delete owned events.
- Manage event information.
- Access organizer dashboard.

### Administrator Module
- Access the admin dashboard.
- Manage users and user roles.
- Manage organizers and events.
- Monitor bookings and platform statistics.

---

## Technology Stack

### Frontend
- React.js 19
- Vite
- JavaScript (ES6+)
- HTML5 & CSS3
- React Router DOM
- Axios
- Recharts
- Lucide React
- React Icons

### Backend
- Node.js
- Express.js
- RESTful APIs
- MySQL
- MySQL2
- JWT Authentication
- bcryptjs
- Multer
- QRCode
- Express Validator

### Development & Testing Tools
- Visual Studio Code
- Git & GitHub
- Postman
- MySQL

---

## System Architecture

Eventify follows a client-server architecture.

```text
             CUSTOMER / ORGANIZER / ADMIN
                         |
                         v
                 REACT FRONTEND
                   (Vite)
                         |
                         v
                 AXIOS / REST APIs
                         |
                         v
                NODE.JS + EXPRESS
                         |
             -----------------------
             |          |          |
             v          v          v
        AUTHENTICATION  EVENTS   BOOKINGS
             |          |          |
             -----------------------
                         |
                         v
                    MYSQL DATABASE
                         |
                         v
                QR CODE GENERATION
```

---

## Project Structure

```text
Eventify/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/tharushikanp/Eventify.git
cd Eventify
```

### 2. Backend Installation

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory.

Configure the following environment variables:

```env
PORT=5000

DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=eventify

JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own local credentials.

Create the MySQL database named `eventify` and configure the required database tables before starting the application.

Start the backend development server:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 3. Frontend Installation

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## Security & Authentication

- Password hashing using bcryptjs.
- JSON Web Token (JWT) authentication.
- Protected API endpoints.
- Role-based authorization.
- Input validation.
- Environment-based configuration for sensitive information.

---

## User Interface

- Responsive design for desktop, tablet, and mobile.
- Dark and light theme support.
- Modern glassmorphism-inspired UI.
- Event search and filtering.
- Interactive dashboards.
- Clean and user-friendly navigation.

---

## Skills Demonstrated

### System Analysis & Business Analysis
- Requirements Gathering and Analysis
- Functional and Non-Functional Requirements
- Stakeholder Identification
- Business Process Analysis
- System Workflow Analysis
- System Design and Architecture
- Database Analysis and Design
- System Documentation

### Technical Skills
- Full-Stack Web Development
- REST API Development
- Database Management
- Authentication and Authorization
- Software Testing
- Debugging and Problem Solving
- Git and GitHub Version Control

---

## Future Enhancements

- Online payment gateway integration.
- Email notifications and booking confirmations.
- Advanced event analytics and reporting.
- Additional system documentation and UML diagrams.

---

## Project Information

**Project Name:** Eventify – Online Event Management System

**Project Type:** University Full-Stack Software Development Project

**Primary Career Focus:** System Analysis & Requirements Engineering

**Development Approach:** Requirements Analysis, System Design, Implementation, and Testing.

---

## Repository

GitHub: https://github.com/tharushikanp/Eventify

---

*Eventify demonstrates the practical application of System Analysis, Requirements Engineering, Database Design, and Full-Stack Software Development in building a real-world web-based information system.*