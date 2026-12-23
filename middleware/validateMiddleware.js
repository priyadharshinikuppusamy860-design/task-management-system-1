const mongoose = require("mongoose");

const allowedFields = ["title", "description", "status", "priority", "category", "dueDate"];

// Check that the :id in the URL is a valid MongoDB ObjectId
const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID" });
  }
  next();
};

// Check the request body for create and update
const validateBody = (req, res, next) => {
  const body = req.body;

  if (!body || typeof body !== "object" || Array.isArray(body) || Object.keys(body).length === 0) {
    return res.status(400).json({ success: false, message: "Request body must be a non-empty JSON object" });
  }

  const unknown = Object.keys(body).filter((key) => !allowedFields.includes(key));
  if (unknown.length > 0) {
    return res.status(400).json({ success: false, message: `Unknown field(s): ${unknown.join(", ")}` });
  }

  for (const field of ["title", "description"]) {
    if (body[field] !== undefined && body[field] !== null && typeof body[field] !== "string") {
      return res.status(400).json({ success: false, message: `${field} must be a string` });
    }
  }

  next();
};

module.exports = { validateId, validateBody };
