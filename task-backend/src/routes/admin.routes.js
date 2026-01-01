const express = require("express");
const app = express.Router();

const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  updateTaskStatus, 
  adminDashboard
} = require("../controllers/adminController");

const { isAdmin } = require("../middlewares/roleMiddleware");

// ADMIN ONLY ROUTES
app.use(isAdmin);

app.post("/create-tasks", createTask);
app.get("/getalltasks", getAllTasks);
app.get("/tasks/:id", getTaskById);
app.put("/update-tasks/:id", updateTask);
app.delete("/delete-tasks/:id", deleteTask);
app.patch("/tasks-status/:id", updateTaskStatus);
app.get("/dashboard", isAdmin, adminDashboard);

module.exports = app;
