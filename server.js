const express = require("express");
const app = express();
const PORT = 3000;
let tasksList = require("./routes/tasksList")
const tasks_routes_direct = require("./routes/tasks").tasks

app.use(express.json());

app.use("/tasks", tasks_routes_direct);


// app.get("/tasks", (req, res) => {
//   try {
//     res.status(200).json(tasksList);
//   } catch (err) {
//     res.status(500).json({
//       message: "Error retrieving tasks",
//       error: err.message,
//     });
//   }
// });

// app.post("/tasks/:id", (req, res)=>{
//   const {id} = req.params;
//   const task = req.body;

//   tasksList[id] = task;
//   res.status(201).json({
//     message: "Task created successfully",
//     task: tasksList[id]
//   });

// });

app.listen(
  PORT,
  ()=> {console.log(`app is live and running on PORT ${PORT}`)}
)