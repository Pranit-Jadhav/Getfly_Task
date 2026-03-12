import express from "express";
import { createProject, deleteProject, getProjectById, getProjects, 
    updateProject } from "../controllers/project.controller.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import { allowRoles } from "../middlewares/role.js";

const router = express.Router();


// Projext Routes

router.post("/", verifyToken, allowRoles("admin", "manager"), createProject);
router.get("/", verifyToken, getProjects);
router.get("/:id", verifyToken, getProjectById);
router.put("/:id", verifyToken, allowRoles("admin", "manager"), updateProject);
router.delete("/:id", verifyToken, allowRoles("admin"), deleteProject);



export default router;