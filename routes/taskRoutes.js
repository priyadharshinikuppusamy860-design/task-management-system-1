const express = require("express");
const {
  createTask,
  getTasks,
  getTaskStats,
  getOverdueTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { validateId, validateBody } = require("../middleware/validateMiddleware");

const router = express.Router();

router.route("/").get(getTasks).post(validateBody, createTask);

// These two must be above "/:id", otherwise "stats" is read as an id
router.get("/stats", getTaskStats);
router.get("/overdue", getOverdueTasks);

router
  .route("/:id")
  .get(validateId, getTaskById)
  .patch(validateId, validateBody, updateTask)
  .delete(validateId, deleteTask);

module.exports = router;
