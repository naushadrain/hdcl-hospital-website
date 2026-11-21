import { contactSchema } from "@/zod/contact.schema";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { success: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // TODO: save the message to the database / send an email notification.
  return Response.json({ success: true, message: "Thank you! We will contact you soon." });
}
