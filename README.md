# Construction Field Management – Backend API

A backend system built to manage **users, projects, and daily progress reports (DPR)** for a construction site management platform.  
This project implements **REST APIs**, **role-based access**, **authentication**, and a **MySQL relational database** using Node.js and Sequelize.

---

##  Features

- **JWT Authentication**: Secure login and session management
- **Role-based access control:** Admin, Manager, Worker
- **Project Management:** Create, read, update, and delete construction projects
- **Daily Progress Reports (DPR):** Track daily work, weather,Worker count.


---

## 🛠 Tech Stack

- **Backend:** Node.js (Express)
- **Database:** MySQL
- **ORM:** Sequelize
- **Authentication:** JWT
- **Validation:** Zod  Validator
- **Password hashing:** bcryptjs
- **Environment:** dotenv
---


## 📂 Project Structure

```

CONSTRUCTION_APP_BACKEND/
│── config/                   # Database connection & Sequelize initialization     
|
│── controllers/
│   ├── auth.controller.js    # Login, register, token handling
│   ├── dpr.controller.js     # Daily Progress Report logic
│   └── project.controller.js # Project CRUD logic
|
│── middlewares/
│   ├── role.js               # Role-based access control
│   └── verifyToken.js        # JWT authentication middleware
│
│── models/
│   ├── DailyReport.js        # Sequelize model for daily reports
│   ├── Project.js            # Sequelize model for projects
│   └── User.js               # Sequelize model for users
│
│── routes/
│   ├── auth.routes.js        # Auth endpoints (/api/auth)
│   ├── dpr.routes.js         # Daily report endpoints (/api/dpr)
│   └── project.routes.js     # Project endpoints (/api/project)
│
│── schemas/                  # Zod validation
│── utils/                    # error handlers.
│── .env.example              # Template for environment variables
│── .gitignore
│── index.js                  # App entry point (Express server setup)
│── package.json
│── package-lock.json
│── README.md


```
---

## ⚙️ Installation & Setup

### 1️. Clone the repository

```bash
git clone https://github.com/Pranit-Jadhav/Construction_App_Backend.git
cd Construction_App_Backend
```

### 2.Install dependencies

```bash
npm install

```

### 3. Configure environment variables

```bash
DB_HOST=localhost
DB_USER=root
DB_PASS=yourpassword
DB_NAME=construction_db
JWT_SECRET=yourjwtsecret
PORT=3000

```

### 4.Setup MySQL database

```bash
CREATE DATABASE construction_app_db;
```

### 5.Start the server

```bash
nodemon index.js   

or 

node index.js

```

Open http://localhost:3000 in your browser.


##  API Endpoints

Below is the complete list of API endpoints for Authentication, Projects, and Daily Progress Reports (DPR).




###  Authentication

#### 1. **POST /auth/register**  - Create a new user account.  

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "password": "password123",
  "phone": "9876543210"
}
```

#### 2. **POST /auth/login** - Login and receive JWT token.  

**Body:**
```json
{
  "email": "john@gmail.com",
  "password": "password123"
}

```

###  Projects

#### 1. **POST /projects** - Create a new project. (Admin / Manager only).

**Body:**
```json
{
  "name": "Bridge Construction",
  "description": "Foundation stage work",
  "startDate": "2024-01-10",
  "endDate": "2024-04-18",
  "budget": 2000000,
  "location": "Pune"
}

```

#### 2. **GET /projects** - List of all projects.


**Query Params (optional):**
```ini
status=active
limit=10
offset=0
```



#### 3. **GET /projects/:id** - Get full project details including DPRs.

#### 4. **PUT /projects/:id** - Update project details.

**Body:**
```json
{
  "name": "Updated Project",
  "status": "active",
  "description": "Updated work description"
}

```

#### 5. **DELETE /projects/:id** - Delete a project. (Admin only).



###  Daily Progress Reports (DPR)

#### 1. **POST /projects/:id/dpr**  - Create new DPR for a project.

**Body:**
```json
{
  "date": "2024-01-12",
  "work_description": "Steel framing completed",
  "weather": "Sunny",
  "worker_count": 18
}

```

#### 2. **GET /projects/:id/dpr** - Get all DPRs for a project.

**Query Params (optional):**
```ini
date=2024-01-12
```









