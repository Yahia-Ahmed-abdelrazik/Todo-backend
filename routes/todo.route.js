import experss from "express";
const router = experss.Router();
//
import {
  getAllTodos,
  addNewTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todo.controller.js";

//GET all todos
router.get("/", getAllTodos);
//Add new todo
router.post("/", addNewTodo);
//update todo
router.patch(":id", updateTodo);
//delete todo
router.delete(":id", deleteTodo);

//
export default router;
