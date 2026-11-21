import { z } from "zod";

export const departmentSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and dashes"),
  name: z.string().min(2),
  description: z.string().min(10),
  icon: z.string().min(1),
});

export type Department = z.infer<typeof departmentSchema>;
