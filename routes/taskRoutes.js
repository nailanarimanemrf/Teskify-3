import express from "express";
import { createTask, getTasks, updateTask, deleteTask } from "../controllers/taskController.js";

const router = express.Router();

router.post("/", createTask);       // Créer une tâche
router.get("/", getTasks);          // Lire toutes les tâches
router.put("/:id", updateTask);     // Mettre à jour une tâche
router.delete("/:id", deleteTask);  // Supprimer une tâche

export default router;
