import experss from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import todoRoutes from "./routes/todo.route.js";

//.env config
dotenv.config();
// express app
const app = experss();

//
app.use(experss.json());
//routes
app.use("/api/todos", todoRoutes);

// connect to database and start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});

export default app;
