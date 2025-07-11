const mongoose = require("mongoose");

const todosSchema = new mongoose.Schema({
  Task: {
    type: String,
    required: true,
  },
  Date: {
    type: Date,
    required: true,
  },
});

const todosModel = mongoose.model("todos", todosSchema);

module.exports = todosModel;
