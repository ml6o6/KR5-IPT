import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import passwordRoutes from "./routes/password.routes.js";
import requestLogger from "./middlewares/requestLogger.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(requestLogger);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/passwords", passwordRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "API route not found" });
});

export default app;
