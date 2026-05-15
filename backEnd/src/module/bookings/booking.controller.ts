import type { Request, Response } from "express";
import {
  cancelBookingService,
  createBookingService,
  getMyBookingsService,
} from "./booking.service";

export const createBooking = async (req: Request, res: Response) => {
  try {
    const bookingData = req.body;
    const booking = await createBookingService(bookingData);
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const myBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await getMyBookingsService(req.user?.userId!);
    res.status(200).json(bookings);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const cancelBooking = async (req: Request, res: Response) => {
  try {
    const bookingId = req.params.id as string;
    const booking = await cancelBookingService(bookingId);
    res.status(200).json(booking);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};
