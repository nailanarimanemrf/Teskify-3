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
}, {
  timestamps: true
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
