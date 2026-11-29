import { pool } from "../../config/db";

const findEvents = async (eventId: number) => {
  const result = await pool.query(`SELECT * FROM events WHERE id=$1`, [
    eventId,
  ]);

  // console.log(result);

  return result;
};

const updateAvailableSeats = async (
  field: string,
  eventId: number,
  ticketsBooked: number,
) => {
  const result = await pool.query(
    `UPDATE events
     SET available_seats = available_seats ${field === "cancel" ? "+" : "-"} $1,
         updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [ticketsBooked, eventId],
  );

  return result;
};

const createBooking = async (
  payload: any,
  attendeeId: number,
  totalPrice: number,
) => {
  const { event_id, tickets_booked } = payload;

  const result = await pool.query(
    `INSERT INTO bookings
     (event_id, attendee_id, tickets_booked, total_price, status)
     VALUES ($1, $2, $3, $4, 'confirmed')
     RETURNING *`,
    [event_id, attendeeId, tickets_booked, totalPrice],
  );

  return result;
};

// get user booking
const getUserBooking = async (userid: number) => {
  // console.log(userid);
  const result = await pool.query(
    `
    SELECT
      bookings.id,
      json_build_object(
        'id', events.id,
        'title', events.title,
        'date', events.date,
        'location', events.location
      ) AS event,
      bookings.tickets_booked,
      bookings.total_price,
      bookings.status,
      bookings.created_at
    FROM bookings
    JOIN events
    ON bookings.event_id = events.id
    WHERE bookings.attendee_id = $1
    ORDER BY bookings.created_at DESC
    `,
    [userid],
  );
  // console.log(result);
  return result ?? [];
};

// fing booking
const findBooking = async (id: number) => {
  const result = await pool.query(`SELECT * FROM bookings WHERE id=$1 `, [id]);
  return result;
};

const cancelBooking = async (id: number) => {
  const result = await pool.query(
    `UPDATE bookings SET 
    status = 'cancelled', updated_at = NOW()
    WHERE id=$1 RETURNING *`,
    [id],
  );
  return result;
};

export const bookingRepository = {
  findEvents,
  updateAvailableSeats,
  createBooking,
  getUserBooking,
  findBooking,
  cancelBooking,
};
