# Desk Booking System

![React](https://img.shields.io/badge/Frontend-React.js-61DAFB?style=for-the-badge&logo=react&logoColor=000000)
![Vite](https://img.shields.io/badge/Bundler-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/API-Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Containerized-Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)

## Overview

Desk Booking System is a full-stack workplace seat reservation platform that helps employees quickly find, reserve, and manage office desks. It solves the common problem of desk allocation in hybrid or shared-office environments by replacing manual booking processes, spreadsheet tracking, and double-booking confusion with a centralized digital workflow.

Employees can view desk availability, make reservations, cancel bookings, and review booking history from a dedicated dashboard. Administrators can manage desks, users, and reservation records from an admin dashboard. The result is a simpler booking experience, better utilization of office space, and clearer visibility into who has reserved what and when.

## Features

- User authentication
- Role-based access for Employee and Admin users
- Employee dashboard for desk browsing and reservations
- Admin dashboard for managing desks, users, and bookings
- Desk availability management by date
- Desk booking and cancellation
- Booking history and reservation tracking
- Responsive user interface
- Dockerized development and deployment setup

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js, REST APIs |
| Database | PostgreSQL with Sequelize ORM |
| Authentication | JWT-based authentication |
| Tools | Docker, Docker Compose, Git, GitHub, Postman |

## System Architecture

The application follows a straightforward client-server architecture:

`User -> React Frontend -> Express Backend -> PostgreSQL Database`

```mermaid
flowchart LR
  U[User] --> R[React Frontend]
  R --> E[Express Backend]
  E --> P[(PostgreSQL Database)]
  E --> A[JWT Authentication]
```

## Project Structure

```text
Desk Booking System/
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── context/
│       └── pages/
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── src/
├── docker-compose.yml
└── README.md
```

## .env File Design

PORT=5000
DB_HOST=postgres
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=desk_booking
JWT_SECRET=your_secret

## Database Design

The application is built around three core entities:

| Entity | Purpose | Key Fields |
| --- | --- | --- |
| Users / Employees | Stores employee accounts and roles | id, name, email, password, role |
| Desks | Stores office desk records and location details | id, desk_number, description, location |
| Bookings | Stores reservation records for a desk on a specific date | id, employee_id, desk_id, booking_date, status |

### Relationships

- One user can have many bookings.
- One desk can have many bookings over time.
- Each booking belongs to exactly one user and one desk.
- Booking conflicts are prevented by checking for an existing active booking for the same desk and date before creating a new reservation.

## API Endpoints

The backend exposes REST endpoints under `/api`.

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/login` | Log in and receive a JWT token |
| POST | `/api/employees` | Register a new employee account |

### Users

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/employees` | Get all employees for admin use |

> Note: the repository implements employee management under `/api/employees` rather than `/api/users`.

### Desks

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/desks` | Get all desks with availability status |
| POST | `/api/desks` | Create a desk record |
| PUT | `/api/desks/:id` | Update a desk record |
| DELETE | `/api/desks/:id` | Delete a desk record |

### Bookings

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/bookings` | Create a new booking |
| GET | `/api/bookings` | Get all bookings for admin users |
| GET | `/api/bookings/my-bookings` | Get bookings for the authenticated employee |
| PUT | `/api/bookings/:id` | Update a booking |
| DELETE | `/api/bookings/:id` | Cancel a booking |

## Docker Setup

This project is containerized for easy local setup and deployment.

### Build and Run Containers

```bash
docker-compose up --build
```

### Services

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`
- PostgreSQL: `localhost:5432`

### Required Environment Variables

The Docker setup uses the following variables:

| Variable | Purpose |
| --- | --- |
| `DB_HOST` | PostgreSQL host name |
| `DB_USER` | Database username |
| `DB_PASSWORD` | Database password |
| `DB_NAME` | Database name |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `PORT` | Backend port number |

## Installation Without Docker

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd desk-booking-system
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 4. Configure environment variables

Create a `.env` file in the `backend` directory with the required database and auth values.

```env
PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=desk_booking
JWT_SECRET=your_secret_key
```

### 5. Start the backend

```bash
cd backend
npm run dev
```

### 6. Start the frontend

```bash
cd frontend
npm run dev
```

## Challenges Solved

- Managing booking conflicts by checking desk availability before creating reservations.
- Creating role-based access for employees and administrators.
- Designing REST APIs for authentication, desk management, and booking workflows.
- Containerizing the application for predictable local setup and deployment.
- Managing frontend and backend communication through a clean API contract.

## Skills Demonstrated

- Full Stack Development
- React Development
- Backend API Development
- Database Management
- Authentication
- Docker
- Software Architecture
- Git and GitHub

## Future Improvements

- Calendar-based booking
- Email notifications
- Real-time desk availability
- Cloud deployment
- Analytics dashboard
- Mobile application

## Resume Highlights

- Built a full-stack desk booking platform for managing workplace seat reservations.
- Developed role-based authentication flows for employee and admin users.
- Designed RESTful APIs for desk availability, booking, and reservation management.
- Implemented booking conflict prevention to avoid double reservations.
- Modeled relational data for users, desks, and bookings using PostgreSQL and Sequelize.
- Containerized the application with Docker and Docker Compose for repeatable deployment.
- Created responsive frontend dashboards using React and Vite.
- Separated frontend and backend concerns to support maintainable full-stack development.

## License

This project does not currently include a license file. Add one if you plan to publish the repository publicly.
