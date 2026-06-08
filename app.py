from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import sqlite3
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE = os.path.join(BASE_DIR, 'tasks.db')
DIST_DIR = os.path.join(BASE_DIR, 'frontend', 'dist')

app = Flask(__name__, static_folder=DIST_DIR, static_url_path='')
CORS(app)


def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    db = get_db()
    db.execute('''
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT DEFAULT '',
            priority TEXT CHECK(priority IN ('Low', 'Medium', 'High')) DEFAULT 'Medium',
            completed INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            due_date TEXT DEFAULT NULL
        )
    ''')
    try:
        db.execute('ALTER TABLE tasks ADD COLUMN due_date TEXT DEFAULT NULL')
    except Exception:
        pass
    db.commit()
    db.close()


init_db()

# ── API routes ──────────────────────────────────────────────────────────────

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    db = get_db()
    rows = db.execute('SELECT * FROM tasks ORDER BY created_at DESC').fetchall()
    db.close()
    return jsonify([dict(r) for r in rows])


@app.route('/api/tasks', methods=['POST'])
def add_task():
    data = request.get_json()
    due_date = data.get('due_date') or None
    db = get_db()
    cur = db.execute(
        'INSERT INTO tasks (title, description, priority, due_date) VALUES (?, ?, ?, ?)',
        (data['title'], data.get('description', ''), data.get('priority', 'Medium'), due_date)
    )
    db.commit()
    task = db.execute('SELECT * FROM tasks WHERE id = ?', (cur.lastrowid,)).fetchone()
    db.close()
    return jsonify(dict(task)), 201


@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    data = request.get_json()
    due_date = data.get('due_date') or None
    db = get_db()
    db.execute(
        'UPDATE tasks SET title=?, description=?, priority=?, due_date=? WHERE id=?',
        (data['title'], data.get('description', ''), data.get('priority', 'Medium'), due_date, task_id)
    )
    db.commit()
    task = db.execute('SELECT * FROM tasks WHERE id = ?', (task_id,)).fetchone()
    db.close()
    return jsonify(dict(task))


@app.route('/api/tasks/<int:task_id>/toggle', methods=['PATCH'])
def toggle_task(task_id):
    db = get_db()
    db.execute('UPDATE tasks SET completed = CASE WHEN completed=1 THEN 0 ELSE 1 END WHERE id=?', (task_id,))
    db.commit()
    task = db.execute('SELECT * FROM tasks WHERE id = ?', (task_id,)).fetchone()
    db.close()
    return jsonify(dict(task))


@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    db = get_db()
    db.execute('DELETE FROM tasks WHERE id = ?', (task_id,))
    db.commit()
    db.close()
    return '', 204


# ── Serve React SPA ──────────────────────────────────────────────────────────

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_spa(path):
    if path and os.path.exists(os.path.join(DIST_DIR, path)):
        return send_from_directory(DIST_DIR, path)
    return send_from_directory(DIST_DIR, 'index.html')


if __name__ == '__main__':
    app.run(debug=True, port=5000)
