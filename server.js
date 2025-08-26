const express = require("express");

const app = express();
app.use(express.json());
const PORT = 3000;

let todos = [];

app.get("/todos", (req, res) => {
  try {
    res.status(200).json({ todos });
  } catch (error) {
    console.log(error);
  }
});

app.post("/todos", (req, res) => {
  try {
    const { task } = req.body;

    todos.push({ id: todos.length + 1, task });
    console.log(todos);

    res.status(201).json({
      message: "todo created successfully",
      newTodo: todos[todos.lenth - 1],
    });
  } catch (error) {
    console.log(error);
  }
});

app.delete("/todos/:id", (req, res) => {
  try {
    const { id } = req.params;

    if (todos[parseInt(id)]) {
      const remainingTodos = todos.filter((todo) => todo.id === parseInt(id));

      todos = [...remainingTodos];

      res.status(200).json({ message: "todo deleted successfully" });
    } else {
      res.status(404).json({ message: "todo not found" });
    }
  } catch (error) {
    console.log(error);
  }
});

app.listen(PORT, () => {
  console.log(`Sever running on ${PORT}`);
});
