// import { pool } from "../../config/db";
// import { AppError } from "../../utils/AppError";
// import type { IEvent, IUpdateEvent } from "./event.interface";

// const createEvent = async (payload: IEvent, organizerId: number) => {
//   const { title, description, category, date, location, total_seats, price } =
//     payload;

//   const available_seats = total_seats;

//   const result = await pool.query(
//     `INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
//     [
//       title,
//       description,
//       category,
//       date,
//       location,
//       total_seats,
//       available_seats,
//       price,
//       organizerId,
//     ],
//   );
//   return result;
// };

// // get all events
// const getAllEvents = async (search?: string) => {
//   let query = `SELECT * FROM events`;
//   // console.log(query);
//   // create value array to keep sql query parameter
//   const value: string[] = [];

//   // for search-------------
//   if (search) {
//     query = `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1`;
//     value.push(`%${search}%`);
//   }

//   // -------------serarch end------------------

//   query += ` ORDER BY created_at DESC`;

//   const result = await pool.query(query, value);
//   return result;
// };

// // get single event by id
// const getSingleEventById = async (id: number) => {
//   // check the event
//   const result = await pool.query(
//     `SELECT events.*,json_build_object(
//     'id',users.id,
//     'name',users.name,
//     'email',users.email
//     ) AS organizer 
//     FROM events
//     JOIN users
//     ON events.organizer_id = users.id 
//     Where events.id=$1 
//     `,
//     [id],
//   );
//   return result;
// };

// // update event by id

// // check confirmed tickets
// const getConfirmedTickets = async (eventId: number) => {
//   const result = await pool.query(
//     `
//     SELECT COALESCE(SUM(tickets_booked),0) AS sold
//     FROM bookings WHERE event_id=$1
//     AND status = 'confirmed'
//     `,
//     [eventId],
//   );

//   return Number(result.rows[0].sold);
// };

// const updateEvent = async (
//   payload: IUpdateEvent,
//   id: number,
//   availableSeats?: number,
// ) => {
//   const { title, description, category, date, location, total_seats, price } =
//     payload;

//   const result = await pool.query(
//     `UPDATE events
//      SET
//        title = COALESCE($1, title),
//        description = COALESCE($2, description),
//        category = COALESCE($3, category),
//        date = COALESCE($4, date),
//        location = COALESCE($5, location),
//        total_seats = COALESCE($6, total_seats),
//        price = COALESCE($7, price),
//        available_seats = COALESCE($8, available_seats),
//        updated_at = NOW()
//      WHERE id = $9
//      RETURNING *`,
//     [
//       title,
//       description,
//       category,
//       date,
//       location,
//       total_seats,
//       price,
//       availableSeats ?? null,
//       id,
//     ],
//   );

//   return result;
// };

// // delete event
// const deleteEvent = async (id: number) => {
//   // get the event
//   const bookings = await pool.query(
//     `SELECT * FROM bookings WHERE event_id= $1 AND status='confirmed'`,
//     [id],
//   );
//   if (bookings.rowCount === 1) {
//     throw new AppError(
//       400,
//       "Cannot delete event because confirmed bookings exist",
//     );
//   }

//   const result = await pool.query(
//     `DELETE FROM events WHERE id=$1 RETURNING *`,
//     [id],
//   );

//   return result;
// };

// export const eventsRepository = {
//   createEvent,
//   getAllEvents,
//   getSingleEventById,
//   getConfirmedTickets,
//   updateEvent,
//   deleteEvent,
// };
