import type { StaticImageData } from "next/image";
import { z } from "zod";

export const doctorSchema = z.object({
  id: z.string(),
  name: z.string().min(2),
  // Leadership title shown as a badge, e.g. "Chairman", "Director"
  role: z.string().optional(),
  specialization: z.string().min(2),
  department: z.string().min(2),
  qualification: z.string().optional(),
  // Short lines shown under the qualification (institution, positions, ...)
  highlights: z.array(z.string()).optional(),
  // Imported image (see lib/images.ts) or a path inside /public
  photo: z.custom<string | StaticImageData>().optional(),
});

export type Doctor = z.infer<typeof doctorSchema>;
