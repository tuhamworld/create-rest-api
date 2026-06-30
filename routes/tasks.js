const express = require("express");
const tasks_routes = express.Router();
let tasksList = require("./tasksList");

tasks_routes.get("/", (req, res) => {
  try {
    res.status(200).json(tasksList);
  } catch (err) {
    res.status(500).json({
      message: "Error retrieving tasks",
      error: err.message,
    });
  }
});

tasks_routes.post("/:id", (req, res)=>{
  const {id} = req.params;
  const task = req.body;

  tasksList[id] = task;
  res.status(201).json({
    message: "Task created successfully",
    task: tasksList[id]
  });

});


module.exports.tasks = tasks_routes;