const Task = require("../models/task.model");
const User = require("../models/user.model");

/* ======================================
   CREATE TASK (ADMIN)
====================================== */
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, dueDate, priority, assignedTo } = req.body;

    if (!title || !description || !dueDate) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // Check assigned user
    if (assignedTo) {
      const userExists = await User.findById(assignedTo);
      if (!userExists)
        return res.status(404).json({ message: "Assigned user not found" });
    }

    const task = await Task.create({
      title,
      description,
      dueDate,
      priority,
      assignedTo,
      createdBy: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task
    });
  } catch (error) {
    next(error);
  }
};

/* ======================================
   GET ALL TASKS (ADMIN) + PAGINATION
====================================== */
exports.getAllTasks = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Task.countDocuments();

    const tasks = await Task.find()
      .populate("assignedTo", "username email")
      .populate("createdBy", "username email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      tasks
    });
  } catch (error) {
    next(error);
  }
};

/* ======================================
   GET SINGLE TASK
====================================== */
exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "username email")
      .populate("createdBy", "username email");

    if (!task)
      return res.status(404).json({ message: "Task not found" });

    res.status(200).json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

/* ======================================
   UPDATE TASK
====================================== */
exports.updateTask = async (req, res, next) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedTask)
      return res.status(404).json({ message: "Task not found" });

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task: updatedTask
    });
  } catch (error) {
    next(error);
  }
};

/* ======================================
   DELETE TASK
====================================== */
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task)
      return res.status(404).json({ message: "Task not found" });

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

/* ======================================
   UPDATE TASK STATUS
====================================== */
exports.updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const allowed = ["pending", "in-progress", "completed"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!task)
      return res.status(404).json({ message: "Task not found" });

    res.status(200).json({
      success: true,
      message: "Status updated",
      task
    });
  } catch (error) {
    next(error);
  }
};

/* ======================================
   ADMIN DASHBOARD
====================================== */
exports.adminDashboard = async (req, res, next) => {
  try {
    // Total tasks
    const totalTasks = await Task.countDocuments();

    // Pending tasks
    const pendingTasks = await Task.countDocuments({ status: "pending" });

    // Completed tasks
    const completedTasks = await Task.countDocuments({ status: "completed" });

    // In-progress tasks (optional)
    const inProgressTasks = await Task.countDocuments({ status: "in-progress" });

    res.status(200).json({
      success: true,
      data: {
        totalTasks,
        pendingTasks,
        inProgressTasks,
        completedTasks
      }
    });
  } catch (error) {
    next(error);
  }
};

