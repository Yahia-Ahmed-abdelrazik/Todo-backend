import Todo from "../models/todo.model.js";

//GET all todos
const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

//Add new todo
const addNewTodo = async (req, res) => {
  const todo = new Todo({
    title: req.body.title,
    description: req.body.description,
  });
  try {
    const newTodo = await todo.save();
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(400).json({ message: "Server Error", error: error.message });
  }
};

//update todo
const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    // If todo not found
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    // Update todo
    if (
      req.body.title ||
      req.body.description ||
      req.body.completed !== undefined
    ) {
      todo.title = req.body.title;
      todo.description = req.body.description;
      todo.completed = req.body.completed;
    }
    // Save updated todo
    const updatedTodo = await todo.save();
    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(400).json({ message: "Server Error", error: error.message });
  }
};

//delete todo
const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    // If todo not found
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    // Delete todo
    await todo.remove();
    res.status(200).json({ message: "Todo deleted" });
  } catch (error) {
    res.status(400).json({ message: "Server Error", error: error.message });
  }
};

//
export { getAllTodos, addNewTodo, updateTodo, deleteTodo };
