import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Le titre est obligatoire"],
  },
  description: {
    type: String,
  },
  deadline: {
    type: Date,
  },
  status: {
    type: String,
    enum: ["en cours", "terminé"],
    default: "en cours",
  },
  // 🔑 Lien vers l'utilisateur
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", 
    required: true
  }
}, {
  timestamps: true
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
