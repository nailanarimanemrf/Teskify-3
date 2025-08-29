import express from "express";
import Task from "../models/Task.js";
import auth from "../middleware/authMiddleware.js"; // ✅ import du middleware

const router = express.Router();

// ➕ Créer une tâche (protégée par JWT)
router.post("/", auth, async (req, res) => {
  try {
    const newTask = new Task({
      ...req.body,
      user: req.user.id, // Associe la tâche à l'utilisateur connecté
    });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📋 Récupérer les tâches de l'utilisateur connecté
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ Modifier une tâche
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id }, // Vérifie que la tâche appartient à l'utilisateur
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ error: "Tâche non trouvée ❌" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🗑️ Supprimer une tâche
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!task) return res.status(404).json({ error: "Tâche non trouvée ❌" });
    res.json({ message: "Tâche supprimée ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
