import DailyReport from "../models/DailyReport.js";
import Project from "../models/Project.js";
import User from "../models/User.js";
import {
  createProjectSchema,
  updateProjectSchema,
} from "../schemas/project.schema.js";

export const createProject = async (req, res, next) => {
  try {
    const parsed = createProjectSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(createError(400, "Enter the correct Data"));
    }
    const {
      name,
      description,
      start_date,
      end_date,
      status,
      budget,
      location,
    } = parsed.data;

    const project = await Project.create({
      name,
      description,
      start_date,
      end_date,
      status,
      budget,
      location,
      created_by: req.user.id,
    });

    return res.status(201).json({
      message: "Project created successfully",
      projectID: project.id,
    });
  } catch (error) {
    next(error);
  }
};

export const getProjects = async (req, res, next) => {
  try {
    const { status } = req.query;

    //invalid status
    const validStatuses = ["planned", "active", "completed"];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status filter" });
    }

    let limit = parseInt(req.query.limit);
    let offset = parseInt(req.query.offset);
    // default limit
    if (isNaN(limit) || limit <= 0) limit = 10;
    //  max limit
    if (limit > 100) limit = 100;
    // default offset
    if (isNaN(offset) || offset < 0) offset = 0;

    const projects = await Project.findAll({
      where: status ? { status } : {},
      include: [{ model: User, as: "creator", attributes: ["id", "name"] }],
      limit,
      offset,
    });

    return res.status(200).json(projects);
  } catch (e) {
    next(e);
  }
};

export const getProjectById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }

    const project = await Project.findByPk(id, {
      include: [
        {
          model: DailyReport,
        },
      ],
    });
    if (!project) return res.status(404).json({ message: "Project not found" });

    return res.status(200).json(project);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const updateProject = async (req, res, next) => {
  try {
    const parsed = updateProjectSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(createError(400, "Invalid input "));
    }

    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }

    const project = await Project.findByPk(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const [updatedRowsCount] = await Project.update(parsed.data, {
      where: { id },
    });
    if (updatedRowsCount === 0) {
      return res.status(404).json({ message: "No changes applied" });
    }

    return res.status(200).json({ message: "Project updated successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }

    const project = await Project.findByPk(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const deletedCount = await Project.destroy({ where: { id } });
    if (deletedCount === 0) {
      return res.status(404).json({ message: "Project not found" });
    }

    return res.status(200).json({ message: "Project deleted successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
