import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import dprRoutes from "./routes/dpr.routes.js";
import projectRoutes from "./routes/project.routes.js";
import { connectToDB } from "./config/db.js";

dotenv.config();

const PORT = 3000 || process.env.PORT;
const app = express();

//middlewares
app.use(express.json());

//routing middleware
app.use("/auth", authRoutes);
app.use("/projects", projectRoutes);
app.use("/projects", dprRoutes);

app.listen(PORT, () => {
  connectToDB();
  console.log(`Server running on the PORT ${PORT}`);
});
