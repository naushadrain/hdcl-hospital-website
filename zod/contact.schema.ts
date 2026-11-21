import { z } from "zod";

export const inquiryTypes = ["appointment", "inquiry"] as const;

export const contactSchema = z.object({
  type: z.enum(inquiryTypes),
  name: z.string().trim().min(2, "Name is required"),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  department: z.string().trim().optional(),
  preferredDate: z.string().trim().optional(),
  message: z.string().trim().min(5, "Please write a short message"),
});

export type ContactInput = z.infer<typeof contactSchema>;
