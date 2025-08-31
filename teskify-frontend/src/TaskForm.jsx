import { useState } from "react";
import API from "./api";

export default function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("moyenne");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/tasks", {
        title,
        description,
        deadline,
        priority,
      });
      onTaskCreated(res.data); // ajoute la tâche dans la liste
      setTitle("");
      setDescription("");
      setDeadline("");
      setPriority("moyenne");
    } catch (err) {
      console.error("Erreur création tâche :", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>Ajouter une tâche</h2>
      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <br />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />
      <br />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="basse">Basse</option>
        <option value="moyenne">Moyenne</option>
        <option value="haute">Haute</option>
      </select>
      <br />
      <button type="submit">+ Ajouter la tâche</button>
    </form>
  );
}
