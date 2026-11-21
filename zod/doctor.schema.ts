import { z } from "zod";

export const doctorSchema = z.object({
  id: z.string(),
  name: z.string().min(2),
  specialization: z.string().min(2),
  department: z.string().min(2),
  qualification: z.string().min(2),
  experience: z.number().int().min(0),
});

export type Doctor = z.infer<typeof doctorSchema>;
