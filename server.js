require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); // read JSON request bodies

// Log every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.get("/", (req, res) => {
  res.send(`
    <h1>Task Management REST API</h1>
    <p>Built with Node.js, Express and MongoDB.</p>
    <p><a href="/api/tasks">View tasks (JSON)</a></p>
    <p><a href="https://github.com/priyadharshinikuppusamy860-design/task-management-system-1">Source code</a></p>
  `);
});

app.use("/api/tasks", taskRoutes);

app.use(notFound);
app.use(errorHandler);

// Start the server only after the database is connected
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
