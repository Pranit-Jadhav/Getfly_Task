import { z } from "zod";

export const dprSchema = z.object({
  date: z.string(),
  work_description: z.string(),
  weather: z.string(),
  worker_count: z.number(),
});
