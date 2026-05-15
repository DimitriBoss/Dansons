import { prisma } from "../../config/prisma";
import type { BookingInput } from "./bookings.validation";

export const createBookingService = async (bookingData: BookingInput) => {
  // TODO: Implement booking creation logic

  // Le cours existe → sinon 404

  const course = await prisma.course.findUnique({
    where: { id: bookingData.courseId },
  });

  if (!course) {
    throw new Error("Cours pas trouve");
  }

  // L'élève n'a pas déjà réservé ce cours → sinon 409 Conflict
  // Si le cours a été annulé, on permet la réservation en réactivant le booking

  const existingBooking = await prisma.booking.findUnique({
    where: {
      userId_courseId: {
        userId: bookingData.userId,
        courseId: bookingData.courseId,
      },
    },
  });

  if (existingBooking) {
    if (existingBooking.status === "CANCELLED") {
      // on met le statut sur confirmed
      await prisma.booking.update({
        where: {
          id: existingBooking.id,
        },
        data: {
          status: "CONFIRMED",
        },
      });
      return await prisma.booking.findUnique({
        where: { id: existingBooking.id },
        include: {
          course: true,
          user: true,
        },
      });
    } else {
      throw new Error("L'élève a déjà réservé ce cours");
    }
  }

  // Le cours n'est pas complet → compter les bookings active et comparer à capacity → sinon 400

  const bookingCount = await prisma.booking.count({
    where: {
      courseId: bookingData.courseId,
      status: "CONFIRMED",
    },
  });

  if (bookingCount >= course.maxStudents) {
    throw new Error("Le cours est complet");
  }

  // Le cours n'est pas déjà passé
  const now = new Date();
  if (course.startTime <= now) {
    throw new Error("Le cours est déjà passé");
  }

  // Créer la réservation
  const booking = await prisma.booking.create({
    data: {
      userId: bookingData.userId,
      courseId: bookingData.courseId,
      status: "CONFIRMED",
    },
    include: {
      course: true,
      user: true,
    },
  });

  return booking;
};

export const getMyBookingsService = async (userId: string) => {
  // TODO: Implement getting user's bookings
  // on verifie si l'utilisateur existe
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new Error("Utilisateur pas trouve");
  }

  // on recherche ses reservations et on lui retourne
  const bookings = await prisma.booking.findMany({
    where: {
      userId: userId,
      status: "CONFIRMED",
    },
    include: {
      course: true,
      user: true,
    },
  });

  console.log("Getting user's bookings:", userId);
  return bookings;
};

export const cancelBookingService = async (bookingId: string) => {
  // TODO: Implement canceling a booking

  // verifier si le cours existe
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
  });

  if (!booking) {
    throw new Error("Réservation pas trouvée");
  }

  // Mettre à jour le statut de la réservation
  const updatedBooking = await prisma.booking.update({
    where: { id: bookingId },
    data: { status: "CANCELLED" },
  });

  return updatedBooking;
};
