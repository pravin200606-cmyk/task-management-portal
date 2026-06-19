const db = require('../config/db');

class Task {
  // Get all tasks, sorted by creation date descending
  static async getAll() {
    const [rows] = await db.query('SELECT * FROM tasks ORDER BY created_at DESC');
    return rows;
  }

  // Create a new task
  static async create(title, description, status) {
    const [result] = await db.query(
      'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
      [title, description, status]
    );
    return { id: result.insertId, title, description, status };
  }

  // Find a single task by ID
  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
    return rows[0] || null;
  }

  // Update status of an existing task
  static async updateStatus(id, status) {
    const [result] = await db.query(
      'UPDATE tasks SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  }

  // Delete a task by ID
  static async delete(id) {
    const [result] = await db.query('DELETE FROM tasks WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Task;
