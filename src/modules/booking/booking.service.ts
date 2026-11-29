import { AppError } from "../../utils/AppError";
import { bookingRepository } from "./booking.repository";

const bookEventTicket = async (
  payload: {
    event_id: number;
    tickets_booked: number;
  },
  userId: number,
  userRole: number,
) => {
  // find the events
  const eventResult = await bookingRepository.findEvents(payload.event_id);
  if (eventResult.rows[0].length === 0) {
    throw new AppError(404, "event not found");
  }

  const event = eventResult.rows[0];
  // console.log(event);

  if (event.organizer_id === userId) {
    throw new AppError(403, "organizers cannot book their own events");
  }

  if (new Date(event.date).getTime() <= Date.now()) {
    throw new AppError(400, "This event has already passed");
  }

  // 6. Check available seats
  if (event.available_seats < payload.tickets_booked) {
    throw new AppError(400, "Insufficient available seats");
  }

  // 7. Calculate total price
  const totalPrice = Number(event.price) * payload.tickets_booked;

  // 8. Decrease available seats
  await bookingRepository.updateAvailableSeats(
    "booking",
    payload.event_id,
    payload.tickets_booked,
  );

  // 9. Create booking
  const bookingResult = await bookingRepository.createBooking(
    payload,
    userId,
    totalPrice,
  );

  return bookingResult;
};

// get user booking
const getUserBooking = async (userId: number) => {
  const result = await bookingRepository.getUserBooking(userId);
  // console.log(result);
  return result;
};

// cancel booking
const cancelBooking = async (id: number, userId: number) => {
  const findBookingResult = await bookingRepository.findBooking(id);
  // console.log(findBookingResult);
  if (findBookingResult.rows.length === 0) {
    throw new AppError(404, "booking not found");
  }

  if (findBookingResult.rows[0].attendee_id !== userId) {
    throw new AppError(403, "booking belongs to another user");
  }

  if (findBookingResult.rows[0].status === "cancelled") {
    throw new AppError(409, "already cancelled");
  }

  const findEvent = await bookingRepository.findEvents(
    findBookingResult.rows[0].event_id,
  );
  // console.log("findEvent", findEvent);
  if (new Date(findEvent.rows[0].date).getTime() <= Date.now()) {
    throw new AppError(400, " invalid id / event already passed");
  }

  // now update the booking
  const result = await bookingRepository.cancelBooking(id);
  // console.log(result);

  // add tickets booked to the events available seats

  await bookingRepository.updateAvailableSeats(
    "cancel",
    findBookingResult.rows[0].event_id,
    findBookingResult.rows[0].tickets_booked,
  );

  return result;
};
export const bookingService = {
  bookEventTicket,
  getUserBooking,
  cancelBooking,
};
