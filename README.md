# AeroSite - Construction Management API

A professional Node.js backend for the AeroSite ecosystem. This system manages construction projects, attendance, and Daily Progress Reporting (DPR).

## 🚀 Features

- **Robust Authentication**: Secure Register/Login flow using JWT and Bcrypt hashing.
- **RBAC (Role-Based Access Control)**: Permission-based access for `Admin`, `Manager`, and `Worker` roles.
- **Project Management**: Full CRUD operations for project lifecycle management.
- **Daily Progress Reports (DPR)**: Nested reporting system allowing workers to submit daily site updates.
- **Data Integrity**: Global input validation (express-validator) and sanitized database queries (Sequelize).
- **Professional Architecture**: Clean, modular separating of Concerns (Routes -> Controllers -> Models).

## 📂 Project Structure

```
src/
├── config/
│   └── database.js          # Sequelize & Database pool configuration
├── models/
│   ├── user.model.js        # User identity & roles
│   ├── project.model.js     # Project details & metadata
│   ├── dailyReport.model.js # Daily site reporting data
│   └── index.js             # Table associations & Sequelize init
├── controllers/
│   ├── auth.controller.js    # Authentication & Token logic
│   ├── project.controller.js # Project CRUD & logic
│   └── dpr.controller.js     # Daily reporting logic
├── routes/
│   ├── auth.routes.js        # /api/auth endpoints
│   ├── project.routes.js     # /api/projects endpoints
│   └── dpr.routes.js         # /api/projects/:id/dpr endpoints
├── middleware/
│   ├── auth.middleware.js    # JWT verification
│   ├── role.middleware.js    # RBAC enforcement
│   ├── validation.middleware.js # Standardized validation error handling
│   └── errorHandler.js       # Global async error catcher
├── validators/
│   ├── auth.validator.js     # Auth-specific rules
│   ├── project.validator.js  # Project-specific rules
│   └── dpr.validator.js      # Reporting-specific rules
├── scripts/
│   └── seed.js               # Database demo data seeder
└── server.js                 # Application entry point & lifecycle management
```

## 🛠️ Tech Stack

- **Runtime**: Node.js (Express.js)
- **Database**: MySQL 8.0+
- **ORM**: Sequelize
- **Security**: JWT (JSON Web Tokens), Bcrypt.js
- **Validation**: express-validator

## 🛠️ Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp .env.example .env
   # Edit .env with your MySQL credentials and JWT secret
   ```

3. **Database Setup**
   Ensure MySQL is running and create the database:
   ```sql
   CREATE DATABASE internship_db;
   ```
   Alternatively, you can run the provided `database.sql` script in your MySQL client to set up the schema and tables automatically.

4. **Seed Demo Data** (Optional)
   ```bash
   npm run seed
   # Creates admin@example.com, manager@example.com, and worker@example.com (password: password123)
   ```

5. **Start the Server**
   ```bash
   npm run dev
   ```

## 🔌 API Documentation

Detailed request examples can be found in the [Postman Collection](./postman_collection.json).

### Authentication
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Authenticate and receive JWT |

### Projects
| Method | Endpoint | Access | Role Required |
| :--- | :--- | :--- | :--- |
| GET | `/api/projects` | Private | All |
| POST | `/api/projects` | Private | Admin, Manager |
| GET | `/api/projects/:id` | Private | All |
| PUT | `/api/projects/:id` | Private | Admin, Manager |
| DELETE | `/api/projects/:id` | Private | Admin |

### Daily Progress Reports (DPR)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/api/projects/:id/dpr` | Private | Submit a new daily report |
| GET | `/api/projects/:id/dpr` | Private | Fetch all reports for a specific project |

## 🛡️ Role-Based Permissions

- **Admin**: Full access to all projects, user management, and reporting. Can delete projects.
- **Manager**: Can create/edit projects and monitor all reports.
- **Worker**: Can view all projects and submit daily reports.

## 🧪 Development Notes

- **Validation**: All endpoints are protected with `express-validator`. Invalid inputs return a `400 Bad Request` with specific field details.
- **Error Handling**: A centralized error handler catches all `500` errors and returns sanitized JSON.
- **Database**: Sequelize `sync()` is enabled on startup for easy development (configured to `alter: false` for safety).

---

## 📬 Deliverables
- [x] Source code with clean structure
- [x] SQL script (`database.sql`)
- [x] `.env.example`
- [x] README with instructions
- [x] Postman collection (`postman_collection.json`)

---
**Author**: Shravani Sunil Dakve
