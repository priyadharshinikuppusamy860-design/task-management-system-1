# Task Management System (REST API)

A backend REST API to create, view, update, delete, search and filter tasks. All data is stored in MongoDB.

**Live link:** https://task-management-system-1-jb74.onrender.com

## Features
- Create, view, update and delete tasks
- Input validation and error handling
- Filter by status, priority and category
- Search by title, sort by creation date or due date
- Task summary counts
- Bonus: pagination, categories, overdue tasks

## Tech stack
Node.js, Express.js, MongoDB, Mongoose, dotenv, Nodemon, Postman

## Setup
1. `git clone <your-repo-url>`
2. `cd task-management-system`
3. `npm install`
4. Copy `.env.example` to `.env` and set your values
5. `npm run dev` (development) or `npm start`

## Environment variables
| Name | Description |
|---|---|
| PORT | Server port (default 5000) |
| MONGO_URI | MongoDB connection string (Atlas or local) |

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | Server status |
| POST | /api/tasks | Create task |
| GET | /api/tasks | All tasks |
| GET | /api/tasks/:id | One task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks?status=Pending | Filter by status |
| GET | /api/tasks?priority=High | Filter by priority |
| GET | /api/tasks?category=Study | Filter by category |
| GET | /api/tasks?search=assignment | Search by title |
| GET | /api/tasks?sort=latest | Sort: latest, oldest, dueDate |
| GET | /api/tasks?page=1&limit=5 | Pagination (default limit 10) |
| GET | /api/tasks/stats | Task summary |
| GET | /api/tasks/overdue | Overdue tasks |

## Sample request body
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "category": "Study",
  "dueDate": "2026-12-31"
}
```

## Status codes
200 success, 201 created, 400 invalid input, 404 not found, 500 server error

## AI usage note
AI (Claude) generated the initial project code, README and Postman collection. _Add what you changed, tested and debugged yourself._
