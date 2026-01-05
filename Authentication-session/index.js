import express from "express";
import { eq } from "drizzle-orm";

import db from "./db/index.js";
import { userSessions, usersTable } from "./db/schema.js";
import userRouter from "./routes/user.routes.js";
import { authenticationMiddleware } from "./middlewares/auth.middleware.js";
import jwt from "jsonwebtoken";

import adminRouter from "./routes/admin.routes.js";

const app = express();
const PORT = process.env.PORT ?? 8000;

app.use(express.json());

/*
app.use(async (req, res, next) => {
  const sessionId = req.headers["session-id"];

  if (!sessionId) {
    return next();
  }

  const [data] = await db
    .select({
      sessionId: userSessions.id,
      id: usersTable.id,
      userId: userSessions.userId,
      name: usersTable.name,
      email: usersTable.email,
    })
    .from(userSessions)
    .rightJoin(usersTable, eq(usersTable.id, userSessions.userId))
    .where((table) => eq(table.sessionId, sessionId));

  if (!data) {
    return next();
  }
  req.user = data;
  return next();
});
*/

app.use(authenticationMiddleware);

app.get("/", (req, res) => {
  return res.json({ status: "Server is up and running" });
});

app.use("/user", userRouter);
app.use("/admin", adminRouter);

app.listen(PORT, () => console.log(`HTTP server is running on PORT: ${PORT}`));
