import { Router } from "express";
import { cancelBooking, createBooking, myBookings } from "./booking.controller";
import { validate } from "../../middleware/validate.middleware";
import { bookingSchema } from "./bookings.validation";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.post("/create", validate(bookingSchema), authMiddleware, createBooking);
router.get("/", authMiddleware, myBookings);
router.delete("/delete/:id", authMiddleware, cancelBooking);

export default router;
