const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      required: [true, "Status cannot be empty"],
      enum: {
        values: ["Pending", "In Progress", "Completed"],
        message: "Status must be Pending, In Progress or Completed",
      },
      default: "Pending",
    },
    priority: {
      type: String,
      required: [true, "Priority cannot be empty"],
      enum: {
        values: ["Low", "Medium", "High"],
        message: "Priority must be Low, Medium or High",
      },
      default: "Medium",
    },
    category: {
      type: String,
      required: [true, "Category cannot be empty"],
      enum: {
        values: ["Personal", "Work", "Study", "Other"],
        message: "Category must be Personal, Work, Study or Other",
      },
      default: "Other",
    },
    dueDate: {
      type: Date,
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model("Task", taskSchema);
