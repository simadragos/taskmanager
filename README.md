# TaskFlow

A full-stack personal task manager built with Python Flask and React. Tasks are stored in a SQLite database and the React frontend is served directly by Flask, making it a single deployable unit.

**Live demo:** https://taskmanager-7u4i.onrender.com

---

## Features

- Create, edit, and delete tasks with a title, description, priority, and due date
- Priority levels: High, Medium, and Low — each with a distinct colour indicator
- Overdue detection: tasks past their due date are highlighted automatically
- Search tasks by title or description in real time
- Filter by status (All, Active, Completed) and by priority
- Progress bar showing the percentage of completed tasks
- Delete confirmation prompt to prevent accidental removals
- Smooth animations throughout using Framer Motion

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Backend  | Python 3, Flask, SQLite           |
| Frontend | React 19, Vite, Tailwind CSS v4   |
| Animations | Framer Motion                   |
| Hosting  | Render                            |

## Project Structure

```
taskmanager/
├── app.py              # Flask application and REST API
├── requirements.txt    # Python dependencies
├── render.yaml         # Render deployment configuration
└── frontend/
    ├── src/
    │   ├── components/ # React components
    │   └── App.jsx     # Root component and state management
    ├── dist/           # Production build served by Flask
    └── package.json
```

## API Endpoints

| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| GET    | /api/tasks                | Return all tasks     |
| POST   | /api/tasks                | Create a new task    |
| PUT    | /api/tasks/\<id\>         | Update a task        |
| PATCH  | /api/tasks/\<id\>/toggle  | Toggle completed     |
| DELETE | /api/tasks/\<id\>         | Delete a task        |

## Running Locally

**Requirements:** Python 3.9+, Node.js 18+

```bash
# Clone the repository
git clone https://github.com/simadragos/taskmanager.git
cd taskmanager

# Install Python dependencies
pip install -r requirements.txt

# Build the frontend
cd frontend
npm install
npm run build
cd ..

# Start the server
python app.py
```

Then open http://localhost:5000 in your browser.
