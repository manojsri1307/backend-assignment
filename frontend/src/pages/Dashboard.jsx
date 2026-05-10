import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function Dashboard() {

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [completed, setCompleted] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  const fetchTasks = async () => {

    try {

      const response = await api.get(
        "tasks/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  
  const createTask = async () => {

    try {

      await api.post(
        "tasks/",
        {
          title,
          description,
          completed,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      setDescription("");
      setCompleted(false);

      fetchTasks();

    } catch (error) {

      console.log(error);
    }
  };

  
  const deleteTask = async (id) => {

    try {

      await api.delete(
        `tasks/${id}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchTasks();

    } catch (error) {

      console.log(error);
    }
  };

  
  const handleEdit = (task) => {

    setTitle(task.title);

    setDescription(task.description);

    setCompleted(task.completed);

    setEditingId(task.id);
  };

  
  const updateTask = async () => {

    try {

      await api.put(
        `tasks/${editingId}/`,
        {
          title,
          description,
          completed,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      setDescription("");
      setCompleted(false);
      setEditingId(null);

      fetchTasks();

    } catch (error) {

      console.log(error);
    }
  };

  const handleLogout = () => {

  localStorage.removeItem("token");

  navigate("/");
};

return (
  <div className="dashboard-container">

    <div className="dashboard-header">

      <h1>Dashboard</h1>

      <button onClick={handleLogout}>
        Logout
      </button>

    </div>

    <div className="task-form">

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <label>
        Completed
      </label>

      <input
        type="checkbox"
        checked={completed}
        onChange={(e) => setCompleted(e.target.checked)}
      />

      <br /><br />

      {
        editingId ? (
          <button onClick={updateTask}>
            Update Task
          </button>
        ) : (
          <button onClick={createTask}>
            Add Task
          </button>
        )
      }

    </div>

    {
      tasks.map((task) => (

        <div
          key={task.id}
          className="task-card"
        >

          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <p>
            Completed:
            {" "}
            {task.completed ? "Yes" : "No"}
          </p>

          <button
            onClick={() => handleEdit(task)}
          >
            Edit
          </button>

          <button
            onClick={() => deleteTask(task.id)}
          >
            Delete
          </button>

        </div>
      ))
    }

  </div>
);
}

export default Dashboard;