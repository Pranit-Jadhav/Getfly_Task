import DailyReport from "../models/DailyReport.js";
import Project from "../models/Project.js";
import { dprSchema } from "../schemas/dpr.schema.js";

export const createDPR = async (req, res) => {
  try {
    const parsed = dprSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid DPR data" });
    }

    const { date, work_description, weather, worker_count } = parsed.data;
    //check if project is present
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }

    const project = await Project.findByPk(id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const dpr = await DailyReport.create({
      project_id: id,
      user_id: req.user.id,
      date,
      work_description,
      weather,
      worker_count,
    });

    return res.status(201).json({
      message: "DPR created",
      dprId: dpr.id,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const getDPRs = async (req, res) => {
  try {
    const projectId = parseInt(req.params.id);
    if (isNaN(projectId)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }

    const project = await Project.findByPk(projectId);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const { date } = req.query;

    const dprs = await DailyReport.findAll({
      where: {
        project_id: req.params.id,
        ...(date && { date }),
      },
    });

    return res.status(200).json({
      projectId,
      date: date || "All DPRs",
      dprs,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
