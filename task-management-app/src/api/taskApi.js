import api from "./axios";

// get all tasks
export const getTasks = (params) =>
  api.get("/tasks", { params });

// get single task
export const getTaskById = (id) =>
  api.get(`/tasks/${id}`);

// create task
export const createTask = (data) =>
  api.post("/tasks", data);

// update task
export const updateTask = (id, data) =>
  api.put(`/tasks/${id}`, data);

// delete task
export const deleteTask = (id) =>
  api.delete(`/tasks/${id}`);
