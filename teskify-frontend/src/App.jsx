import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import API from "./api";

export default function App() {
  const [tasks, setTasks] = useState([]);

  // récupérer les tâches au démarrage
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await API.get("/tasks");
        setTasks(res.data);
      } catch (err) {
        console.error("Erreur récupération tâches :", err);
      }
    };
    fetchTasks();
  }, []);

  // ajouter une nouvelle tâche à la liste sans recharger
  const handleTaskCreated = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Gestionnaire de tâches</h1>
      <TaskForm onTaskCreated={handleTaskCreated} />
      <TaskList tasks={tasks} />
    </div>
  );
}
