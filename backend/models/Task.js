const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

  title: String,
  description: String,

  status: {
    type: String,
    enum: ["pending", "in-progress", "completed"],
    default: "pending"
  },

  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  deadline: Date

}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);