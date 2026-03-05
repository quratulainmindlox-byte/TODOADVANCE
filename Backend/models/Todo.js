const mongoose = require("mongoose");

const todoSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User"  // Link Todo to a specific user
    },
    title: {
      type: String,
      required: [true, "Please add a title"],
    },
    description: {
      type: String,
      default: "",  // Optional field
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low",
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,  // createdAt & updatedAt auto
  }
);

module.exports = mongoose.model("Todo", todoSchema);
