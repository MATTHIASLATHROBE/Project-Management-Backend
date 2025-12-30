# Project Manager

# Short Description

Project Manager is a backend application that enables teams of developers to manage multiple projects and the tasks associated with them. Each project has its own attributes, and tasks are created, assigned, and tracked within specific projects by authorized users.

The system is designed to support structured teamwork, accountability, and efficient project execution.

# Features

👥 Authentication & Roles

User registration and login

JWT-based authentication

Role-based access control (Admin, Developer, Client)

# Project Management

Create and manage multiple projects

Each project has its own attributes (Title, Description, Status...)

Only Admin can manage projects but user can view them

Projects are accessible only to assigned team members

# Task Management

Create tasks under specific projects

Assign tasks to individual developers and Task is being to by an Admin
Developer can only update the task status(Pending, In Progress, Completed)
Track tasks per project

# Authorization

Admins can create projects and tasks

Managers can assign and manage tasks within projects

Admin can Manage all tasks but the Developer who the task is assigned to can only view and update their own tasks Status

---

# Tech Stack

# Backend

Node.js
Express.js

# Database

MongoDB
Mongoose

# Authentication

JSON Web Tokens (JWT)
bcrypt

# Tools

Git & GitHub
Postman

# How to Install & Run

Prerequisites

Node.js (v16+)
MongoDB (local or cloud)
Git

# Installation

git clone https://github.com/your-username/project-manager.git
cd project-manager
npm install

# Environment Setup

# Create a .env file:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

# Application

npm run dev
Server runs at:
http://localhost:9000

# API / Usage (Overview)

# Authentication

Check the Postman folder for more details on the authentication endpoints.

# Projects

Check the Postman folder for more details on the projects endpoints.

# Tasks

Check the Postman folder for more details on the tasks endpoints.

# Future Improvements

Task comments and activity logs

Notifications (email or in-app)

File attachments

Frontend integration (React or Vue)

Team analytics and reports

# Author

Matthias K Lathrobe
Backend Developer | IT Student
Focused on building real-world backend systems
