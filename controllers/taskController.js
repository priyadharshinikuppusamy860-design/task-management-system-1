const Task = require("../models/taskModel");

const taskNotFound = (res) => res.status(404).json({ success: false, message: "Task not found" });

// Escape special characters so the search text is treated as normal text
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// POST /api/tasks
const createTask = async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json({ success: true, message: "Task created successfully", data: task });
};

// GET /api/tasks  (filter, search, sort, pagination)
const getTasks = async (req, res) => {
  const { status, priority, category, search, sort = "latest" } = req.query;

  // Each query parameter must be given only once
  if (Object.values(req.query).some((value) => typeof value !== "string")) {
    return res.status(400).json({ success: false, message: "Each query parameter can be used only once" });
  }

  const filter = {};

  // Allowed values come from the schema, so they are written in one place only
  for (const [field, value] of Object.entries({ status, priority, category })) {
    if (value === undefined) continue;
    const allowed = Task.schema.path(field).enumValues;
    if (!allowed.includes(value)) {
      return res.status(400).json({ success: false, message: `${field} must be one of: ${allowed.join(", ")}` });
    }
    filter[field] = value;
  }

  if (search) {
    filter.title = { $regex: escapeRegex(search), $options: "i" };
  }

  const sortOptions = {
    latest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    dueDate: { dueDate: 1 }, // tasks without a due date come first
  };
  if (!Object.hasOwn(sortOptions, sort)) {
    return res.status(400).json({ success: false, message: "sort must be latest, oldest or dueDate" });
  }

  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({ success: false, message: "page must be 1 or more and limit must be 1 to 100" });
  }

  const total = await Task.countDocuments(filter);
  const tasks = await Task.find(filter)
    .sort({ ...sortOptions[sort], _id: 1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.status(200).json({
    success: true,
    message: "Tasks retrieved successfully",
    total,
    page,
    totalPages: Math.ceil(total / limit),
    count: tasks.length,
    data: tasks,
  });
};

// GET /api/tasks/stats
const getTaskStats = async (req, res) => {
  const [total, pending, inProgress, completed] = await Promise.all([
    Task.countDocuments(),
    Task.countDocuments({ status: "Pending" }),
    Task.countDocuments({ status: "In Progress" }),
    Task.countDocuments({ status: "Completed" }),
  ]);

  res.status(200).json({
    success: true,
    message: "Task summary retrieved successfully",
    data: { total, pending, inProgress, completed },
  });
};

// GET /api/tasks/overdue
const getOverdueTasks = async (req, res) => {
  const startOfToday = new Date();
  startOfToday.setUTCHours(0, 0, 0, 0);

  const tasks = await Task.find({
    dueDate: { $lt: startOfToday },
    status: { $ne: "Completed" },
  }).sort({ dueDate: 1 });

  res.status(200).json({
    success: true,
    message: "Overdue tasks retrieved successfully",
    count: tasks.length,
    data: tasks,
  });
};

// GET /api/tasks/:id
const getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return taskNotFound(res);
  res.status(200).json({ success: true, message: "Task retrieved successfully", data: task });
};

// PATCH /api/tasks/:id
const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return taskNotFound(res);

  task.set(req.body);
  await task.save(); // save() runs all schema validations

  res.status(200).json({ success: true, message: "Task updated successfully", data: task });
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return taskNotFound(res);
  res.status(200).json({ success: true, message: "Task deleted successfully", data: task });
};

module.exports = {
  createTask,
  getTasks,
  getTaskStats,
  getOverdueTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
