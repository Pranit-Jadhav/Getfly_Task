import z from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(6),
  phone: z.string().optional(),
  role: z.enum(["admin", "manager", "worker"]).optional(),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});
