import { eq } from "drizzle-orm";

import express from "express";
import db from "../db/index.js";
import { usersTable } from "../db/schema.js";
import { randomBytes, createHmac } from "node:crypto";

import jwt from "jsonwebtoken";
import { ensureAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.patch("/", ensureAuthenticated, async (req, res) => {
  const user = req.user;
  const { name } = req.body;
  await db.update(usersTable).set({ name }).where(eq(usersTable.id, user.id));

  return res.json({ status: "success" });
});

// Returns current logged in user
router.get("/", ensureAuthenticated, async (req, res) => {
  const user = req.user;

  return res.json({ user });
});

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const [exisitingUser] = await db
    .select({
      email: usersTable.email,
    })
    .from(usersTable)
    .where((table) => eq(table.email, email));

  if (exisitingUser) {
    return res
      .status(400)
      .json({ error: `user with email ${email} already exists` });
  }

  const salt = randomBytes(256).toString("hex");
  const hashPassword = createHmac("sha256", salt)
    .update(password)
    .digest("hex");

  const [user] = await db
    .insert(usersTable)
    .values({
      name,
      email,
      password: hashPassword,
      salt,
    })
    .returning({ id: usersTable.id });

  return res.status(201).json({ status: "success", data: { userId: user.id } });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const [exisitingUser] = await db
    .select({
      email: usersTable.email,
      salt: usersTable.salt,
      password: usersTable.password,
      name: usersTable.name,
      role: usersTable.role,
      id: usersTable.id,
    })
    .from(usersTable)
    .where((table) => eq(table.email, email));

  if (!exisitingUser) {
    return res
      .status(404)
      .json({ error: `user with ${email} does not exist!` });
  }

  const salt = exisitingUser.salt;
  const exisitingHash = exisitingUser.password;

  const newhash = createHmac("sha256", salt).update(password).digest("hex");

  if (newhash !== exisitingHash) {
    return res.status(400).json({ error: `Incorrect password` });
  }
  /*Generate a session for user
  const [session] = await db
    .insert(userSessions)
    .values({
      userId: exisitingUser.id,
    })
    .returning({
      id: userSessions.id,
    });

  return res.json({ status: "success", sessionId: session.id });*/

  // Create a token for a user

  const payload = {
    id: exisitingUser.id,
    email: exisitingUser.email,
    name: exisitingUser.name,
    role: exisitingUser.role,
  };
  const token = jwt.sign(payload, process.env.JWT_secret);

  return res.json({ status: "success", token });
});

export default router;
