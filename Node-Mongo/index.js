import "dotenv/config";
import express from "express";
import { connectMongoDb } from "./connection.js";
import userRouter from "./routes/user.routes.js";
import { authMiddleware } from "./middlewares/auth.middleware.js";

const app = express();
const PORT = process.env.PORT || 8000;

connectMongoDb(process.env.MONGODB_URL).then(() =>
  console.log(`MongoDB connected`)
);

app.use(express.json());
app.use(authMiddleware);

app.use("/user", userRouter);

app.listen(PORT, () => console.log(`Server is running on PORT: ${PORT}`));
