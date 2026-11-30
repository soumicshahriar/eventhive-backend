import { Router } from "express";
import { bookingController } from "./booking.controller";
import authMiddleware from "../../middleware/auth.middleware";

const roles = {
  organizer: "organizer",
  attendee: "attendee",
} as const;
const router = Router();
// router.post(
//   "/",
//   authMiddleware(roles.attendee, roles.organizer),
//   bookingController.bookEventTicket,
// );

// router.get(
//   "/",
//   authMiddleware(roles.attendee, roles.organizer),
//   bookingController.getUserBooking,
// );

// router.patch(
//   "/:id/cancel",
//   authMiddleware(roles.attendee, roles.organizer),
//   bookingController.cancelBooking,
// );

export const bookingRoute = router;
