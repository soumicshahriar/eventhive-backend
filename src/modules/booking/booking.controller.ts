import type { Request, Response } from "express";
import { bookingService } from "./booking.service";
import { AppError } from "../../utils/AppError";
import { resolveTlsa } from "dns";

const bookEventTicket = async (req: Request, res: Response) => {
  const result = await bookingService.bookEventTicket(
    req.body,
    req?.user?.id,
    req?.user?.role,
  );

  res.status(200).json({
    success: true,
    message: "Tickets booked successfully",
    data: result.rows[0],
  });
};

// get users bookings
const getUserBooking = async (req: Request, res: Response) => {
  const userId = req?.user?.id;

  if (!userId) {
    throw new AppError(401, "Missing/Invalid Token ");
  }
  const result = await bookingService.getUserBooking(userId);

  // console.log(result);
  res.status(200).json({
    success: true,
    message: "Bookings retrieved successfully",
    data: result?.rows,
  });
};

// cancel bookings
const cancelBooking = async (req: Request, res: Response) => {
  const userId = Number(req?.user?.id);
  const id = Number(req.params.id);

  const result = await bookingService.cancelBooking(id, userId);

  res.status(200).json({
    success: true,
    message: "Booking cancelled successfully",
    data: result.rows[0],
  });
};

export const bookingController = {
  bookEventTicket,
  getUserBooking,
  cancelBooking,
};
