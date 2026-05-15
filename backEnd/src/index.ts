import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoutes from "./module/auth/auth.routes";
import courseRoutes from "./module/courses/courses.routes";
import bookingRoutes from "./module/bookings/booking.routes";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRoutes);
app.use("/courses", courseRoutes);
app.use("/bookings", bookingRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
