const express = require("express");

const Task = require("../models/Task");

const router = express.Router();

router.post("/create", async (req, res) => {

  try {

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      assignedTo: req.body.assignedTo,
      deadline: req.body.deadline
    });

    res.json(task);

  } catch (err) {
    res.status(500).json(err);
  }

});


router.get("/", async (req, res) => {

  try {

    const tasks = await Task.find()
      .populate("assignedTo", "name email");

    res.json(tasks);

  } catch (err) {
    res.status(500).json(err);
  }

});


router.post("/create", async (req, res) => {

  try {

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      assignedTo: req.body.assignedTo
    });

    res.json(task);

  } catch (err) {
    res.status(500).json(err);
  }

});



router.put("/:id", async (req, res) => {

  try {

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTask);

  } catch (err) {
    res.status(500).json(err);
  }

});

module.exports = router;