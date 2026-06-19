const Task = require('../models/taskModel');

// @desc Get all tasks
// @route GET /tasks
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.getAll();
    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Failed to fetch tasks from the database.' });
  }
};

// @desc Create a task
// @route POST /tasks
exports.createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    // Validation
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required.' });
    }

    if (!description || typeof description !== 'string' || description.trim().length < 20) {
      return res.status(400).json({ error: 'Description must be at least 20 characters long.' });
    }

    const allowedStatuses = ['Pending', 'In Progress'];
    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({ error: 'Status must be either "Pending" or "In Progress".' });
    }

    const newTask = await Task.create(title.trim(), description.trim(), status);
    res.status(201).json(newTask);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task.' });
  }
};

// @desc Update task status
// @route PUT /tasks/:id
exports.updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ['Pending', 'In Progress', 'Completed'];
    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({ error: 'Status must be one of: "Pending", "In Progress", "Completed".' });
    }

    // Verify task existence
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ error: `Task with ID ${id} not found.` });
    }

    const updated = await Task.updateStatus(id, status);
    if (updated) {
      const updatedTask = await Task.findById(id);
      res.status(200).json(updatedTask);
    } else {
      res.status(500).json({ error: 'Failed to update task status.' });
    }
  } catch (error) {
    console.error('Error updating task status:', error);
    res.status(500).json({ error: 'Failed to update task status.' });
  }
};

// @desc Delete task
// @route DELETE /tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Verify task existence
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ error: `Task with ID ${id} not found.` });
    }

    const deleted = await Task.delete(id);
    if (deleted) {
      res.status(200).json({ message: 'Task deleted successfully.', id });
    } else {
      res.status(500).json({ error: 'Failed to delete task.' });
    }
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task.' });
  }
};
