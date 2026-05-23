import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      const res = await fetch("https://notgrld0225.pythonanywhere.com/api/tasks/");
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD or UPDATE TASK
  const handleSubmit = async () => {
    if (!title.trim()) return;

    try {
      if (editId) {
        // UPDATE TASK
        await fetch(`http://127.0.0.1:8000/api/tasks/${editId}/`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title,
          }),
        });

        setEditId(null);
      } else {
        // ADD TASK
        await fetch("http://127.0.0.1:8000/api/tasks/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title,
            is_completed: false,
          }),
        });
      }

      setTitle("");
      fetchTasks();
    } catch (error) {
      console.log("Error saving task:", error);
    }
  };

  // EDIT TASK (load into input)
  const handleEdit = (task) => {
    setTitle(task.title);
    setEditId(task.id);
  };

  // TOGGLE COMPLETE / UNDO
  const toggleComplete = async (task) => {
    try {
      await fetch(`http://127.0.0.1:8000/api/tasks/${task.id}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          is_completed: !task.is_completed,
        }),
      });

      fetchTasks();
    } catch (error) {
      console.log("Error updating task:", error);
    }
  };

  return (
    <div className="container">
      <div className="card">

        {/* TITLE */}
        <h1>Task Manager</h1>

        {/* INPUT SECTION */}
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter a task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={handleSubmit}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* TO DO SECTION */}
        <h3>TO DO</h3>
        <ul>
          {tasks
            .filter((task) => !task.is_completed)
            .map((task) => (
              <li key={task.id}>
                <span>{task.title}</span>

                <div>
                  <button onClick={() => handleEdit(task)}>
                    Edit
                  </button>
                  <button onClick={() => toggleComplete(task)}>
                    Done
                  </button>
                </div>
              </li>
            ))}
        </ul>

        {/* COMPLETED SECTION */}
        <h3>COMPLETED</h3>
        <ul>
          {tasks
            .filter((task) => task.is_completed)
            .map((task) => (
              <li key={task.id} className="done">
                <span>{task.title}</span>

                <button onClick={() => toggleComplete(task)}>
                  Undo
                </button>
              </li>
            ))}
        </ul>

      </div>
    </div>
  );
}

export default App;
