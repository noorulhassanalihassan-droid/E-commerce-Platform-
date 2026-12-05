import express from "express";
import bcrypt from "bcrypt";
import AppDataSource from "../src/config/data-source.js";
import User from "../src/entities/Users.js";

const router = express.Router();

// POST /users -> Register a new user
router.post("/", async (req, res) => {
  try {
    const { name, email, password, age } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "name, email, and password are required" });
    }

    const userRepo = AppDataSource.getRepository(User);
    const existingUser = await userRepo.findOneBy({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = userRepo.create({
      name,
      email,
      password: hashedPassword,
      age: age ?? null,
    });

    const savedUser = await userRepo.save(newUser);

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: savedUser.id,
        name: savedUser.name,
        email: savedUser.email,
        age: savedUser.age,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
