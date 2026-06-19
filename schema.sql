-- Create database if not exists
CREATE DATABASE IF NOT EXISTS project_portal;
USE project_portal;

-- Create tasks table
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
