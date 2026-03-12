import { z } from "zod";

export const createProjectSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  start_date: z.string(),
  end_date: z.string(),
  budget: z.number(),         
  location: z.string(), 
  status: z.enum(["planned", "active", "completed"]).optional(),
});

export const updateProjectSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  status: z.enum(["planned", "active", "completed"]).optional(),
});
