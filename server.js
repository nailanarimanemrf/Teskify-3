import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";

// Charger les variables d'environnement (.env)
dotenv.config();

// Connexion à MongoDB
connectDB();

// Initialiser express
const app = express();

// Middleware pour lire le JSON
app.use(express.json());

// Routes
app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);

// Route de test
app.get("/", (req, res) => {
  res.send("🚀 API Teskify est en marche !");
});

// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur lancé sur le port ${PORT}`);
});
