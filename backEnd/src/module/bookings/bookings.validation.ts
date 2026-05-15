import { z } from "zod";

export const bookingSchema = z.object({
  userId: z.uuid(),
  courseId: z.uuid(),
  bookingDate: z.coerce.date(),
  status: z.enum(["CONFIRMED", "CANCELLED"]),
});

export type BookingInput = z.infer<typeof bookingSchema>;
