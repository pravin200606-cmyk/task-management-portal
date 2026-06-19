# TaskHub: Full Stack Task Management Portal

TaskHub is a premium, modern, and mobile-friendly Task Management Portal. It utilizes a React frontend (styled with Bootstrap and custom glassmorphic CSS animations) and a Node.js + Express backend built using the MVC architecture, storing tasks in a MySQL database.

---

## Key Features
- **Responsive Dashboard**: View tasks in structured cards, including details like Title, Description, Status, and Creation Date.
- **Task Filters**: Filter tasks dynamically by status: *All*, *Pending*, *In Progress*, or *Completed*.
- **Task Creation**: Add tasks with forms incorporating client-side and server-side validations.
- **CRUD Operations**: Mark tasks as completed or delete tasks, directly synchronizing with the MySQL database.
- **Dark Mode**: Smooth theme toggler persisting user preference in `localStorage`.
- **Modern UI & UX**: Customized fonts (Inter), CSS variable-driven theme toggles, and micro-interactions.

---

## Project Folder Structure

```
o2h/
├── backend/
│   ├── config/
│   │   └── db.js              # MySQL connection pool configuration
│   ├── controllers/
│   │   └── taskController.js  # Controller handling request validation & logic
│   ├── models/
│   │   └── taskModel.js       # Database SQL model queries
│   ├── routes/
│   │   └── taskRoutes.js      # REST API route declarations
│   ├── .env                   # Environment variables (credentials)
│   ├── package.json           # Backend npm dependencies and scripts
│   └── server.js              # Express app entry point
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ErrorAlert.jsx     # Reusable error display component
│   │   │   ├── LoadingSpinner.jsx # Reusable loading visualizer
│   │   │   ├── Navbar.jsx         # Header & theme toggle action bar
│   │   │   └── TaskCard.jsx       # Reusable card component for single tasks
│   │   ├── pages/
│   │   │   ├── AddTask.jsx        # Validation form page
│   │   │   └── Dashboard.jsx      # Task grids and filtering page
│   │   ├── services/
│   │   │   └── api.js             # Axios central API handler
│   │   ├── App.css                # Style design tokens and dark mode styles
│   │   ├── App.jsx                # Router definition & theme provider
│   │   └── index.jsx              # React app entry point
│   ├── index.html                 # Vite HTML root template
│   ├── vite.config.js             # Vite configuration file
│   └── package.json               # Frontend npm dependencies and scripts
├── schema.sql                     # SQL script to initialize DB and tables
└── README.md                      # Documentation
```

---

## 1. Database Setup

Ensure your local MySQL server is running on port **3306**.
To create the database and task table:

1. Log in to your MySQL terminal using:
   ```bash
   mysql -u root -p
   ```
   *(Enter password `pra12@vin` when prompted).*

2. Import or run the `schema.sql` script:
   ```sql
   SOURCE c:/Users/pravi/OneDrive/Documents/o2h/schema.sql;
   ```
   Alternatively, you can copy-paste and execute the SQL contents below directly in your MySQL editor.

### Database Schema (`schema.sql`)
```sql
CREATE DATABASE IF NOT EXISTS project_portal;
USE project_portal;

CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample records
INSERT INTO tasks (title, description, status) VALUES
('Set up Project Database', 'Initialize the MySQL database and table schema for the Task Management Portal.', 'Completed'),
('Design Responsive UI', 'Create responsive wireframes and layout designs using Bootstrap and custom CSS rules.', 'In Progress'),
('Implement Form Validations', 'Write frontend validation logic ensuring title is provided and description is at least 20 characters.', 'Pending'),
('Verify API Integration', 'Execute end-to-end integration tests between frontend components and backend Express server.', 'Pending');
```

---

## 2. Environment Variables Configuration

The backend is configured to read database connection details from `.env`. A `.env` file has been created at `./backend/.env` with the following configuration:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=pra12@vin
DB_NAME=project_portal
```

---

## 3. Installation & Run Instructions

Ensure Node.js is installed.

### Step A: Run the Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install backend dependencies (if not already done):
   ```bash
   npm install
   ```
3. Run the development server (runs with nodemon):
   ```bash
   npm run dev
   ```
   *The server will boot and verify database connectivity. It listens on port `5000`.*

### Step B: Run the Frontend
1. Open a new terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies (if not already done):
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   *This starts the web server on port `3000` and automatically opens a browser window.*

---

## 4. API Documentation

The backend exposes a REST API at `http://localhost:5000`.

| Method | Endpoint | Description | Request Body Example |
| :--- | :--- | :--- | :--- |
| **GET** | `/tasks` | Retrieves all tasks, ordered by creation date descending | None |
| **POST** | `/tasks` | Creates a new task. Verifies validations. | `{"title": "Task 1", "description": "This is a descriptive task description.", "status": "Pending"}` |
| **PUT** | `/tasks/:id` | Updates a task status | `{"status": "Completed"}` |
| **DELETE**| `/tasks/:id` | Deletes a task by its ID | None |

---

## 5. Development Assumptions
1. **Status Values**: The application uses three status values: `Pending`, `In Progress`, and `Completed`. The Add Task form permits only `Pending` and `In Progress` as initial values, while the Dashboard actions allow transitioning tasks to `Completed`.
2. **Form Validations**:
   - Title must not be empty or whitespace.
   - Description length must be $\ge$ 20 characters (both on frontend UI and backend server validations).
3. **Database Connection Pool**: The database configuration leverages connection pools (`mysql2/promise`) to automatically manage resources and connection timeouts efficiently.
