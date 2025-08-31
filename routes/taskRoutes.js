import express from "express";
import Task from "../models/Task.js";
import auth from "../middleware/authMiddleware.js"; // ✅ import du middleware

const router = express.Router();

// ➕ Créer une tâche (protégée par JWT)
router.post("/", auth, async (req, res) => {
  try {
    const { title, description, deadline, priority } = req.body;

    const newTask = new Task({
      title,
      description,
      deadline,
      priority: priority || "moyenne", // valeur par défaut
      user: req.user.id, // Associe la tâche à l'utilisateur connecté
    });

    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📋 Récupérer les tâches de l'utilisateur connecté avec filtres
router.get("/", auth, async (req, res) => {
  try {
    const { q, status, sortBy } = req.query;
    const query = { user: req.user.id };

    // 🔎 filtre recherche par titre
    if (q) query.title = { $regex: q, $options: "i" };

    // 🎯 filtre par statut
    if (status) query.status = status;

    // 📅 tri : par deadline (par défaut) ou par date de création
    const sort = sortBy === "createdAt" ? { createdAt: -1 } : { deadline: 1 };

    const tasks = await Task.find(query).sort(sort);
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
