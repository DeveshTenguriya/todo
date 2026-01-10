const express = require("express");
const todosModel = require("../modules/todos");
const Authentication = require("../middleware/auth");

const router = express.Router();

router.use(express.urlencoded({ extended: true }));
router.use(express.json());

router.get("/dashboard", Authentication, (req, res) => {
  res.render("dashboard");
});

router.post("/add-todos", Authentication, async (req, res) => {
  try {
    const { todo, date } = req.body;
    const newtodo = await todosModel.create({
      Task: todo,
      Date: date,
    });
    console.log(newtodo);
    res.status(201).json({ message: "Todo added successfully", todo: newtodo });
  } catch (error) {
    console.error("Error saving todo:", error);
    res
      .status(500)
      .json({ message: "Error saving todo", error: error.message });
  }
});

module.exports = router;

//everything was working fine 
