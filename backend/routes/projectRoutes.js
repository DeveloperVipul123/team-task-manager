const express = require("express");

const Project = require("../models/Project");

const router = express.Router();

router.post("/create", async (req, res) => {

  try {

    const project = await Project.create(req.body);

    res.json(project);

  } catch (err) {
    res.status(500).json(err);
  }

});

module.exports = router;