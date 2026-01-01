const express = require("express");
const app = express();
const { login, signup, getAllUsers, getMyTasks, updateMyTaskStatus, getTasksByPriority, userDashboard } = require("../controllers/userController");
const {authenticate}=require("../middlewares/authMiddleware")
const { isAdmin } = require("../middlewares/roleMiddleware");


app.post("/login", login);
app.post("/signup", signup);
app.get("/getallusers", isAdmin, getAllUsers);
app.get("/get-tasks", authenticate, getMyTasks);
app.patch("/tasks/status/:id", authenticate, updateMyTaskStatus);
app.get("/tasks/priority/:priority", authenticate, getTasksByPriority);
app.get("/dashboard", authenticate, userDashboard);

module.exports = app;