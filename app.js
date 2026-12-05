import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { fileURLToPath } from "url";
import AppDataSource from "./src/config/data-source.js";
import itemRoutes from "./routes/itemRoutes.js";
import userRoutes from "./routes/users.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend server is running");
});

app.use("/items", itemRoutes);
app.use("/users", userRoutes);

const PORT = process.env.PORT || 3000;

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isMain) {
  AppDataSource.initialize()
    .then(() => {
      console.log("DB connected");
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error("DB connection error:", err);
    });
}

export default app;
