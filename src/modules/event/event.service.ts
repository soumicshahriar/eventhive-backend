// import { AppError } from "../../utils/AppError";
// import type { IEvent, IUpdateEvent } from "./event.interface";

// import { eventsRepository } from "./event.repository";

// const createEvent = async (payload: IEvent, organizerId: number) => {
//   // Validate title
//   if (!payload.title?.trim()) {
//     throw new AppError(400, "Title is required");
//   }

//   // Validate description
//   if (!payload.description?.trim()) {
//     throw new AppError(400, "Description is required");
//   }

//   // Validate category
//   const categories = ["tech", "music", "workshop"];

//   if (!categories.includes(payload.category)) {
//     throw new AppError(400, "Category must be tech, music or workshop");
//   }

//   // Validate date
//   if (!payload.date || isNaN(new Date(payload.date).getTime())) {
//     throw new AppError(400, "Valid event date is required");
//   }

//   // Validate location
//   if (!payload.location?.trim()) {
//     throw new AppError(400, "Location is required");
//   }

//   // Validate total seats
//   if (!Number.isInteger(payload.total_seats) || payload.total_seats <= 0) {
//     throw new AppError(400, "Total seats must be greater than 0");
//   }

//   // Validate price
//   if (
//     typeof payload.price !== "number" ||
//     !Number.isFinite(payload.price) ||
//     payload.price < 0
//   ) {
//     throw new AppError(400, "Price must be 0 or greater");
//   }

//   // Validate organizer ID
//   if (!Number.isInteger(organizerId) || organizerId <= 0) {
//     throw new AppError(401, "Invalid organizer ID");
//   }

//   const result = await eventsRepository.createEvent(payload, organizerId);

//   return result;
// };

// // get all events
// const getAllEvents = async (search?: string) => {
//   const result = await eventsRepository.getAllEvents(search);
//   return result;
// };

// // get single event by id
// const getSingleEventById = async (id: number) => {
//   const result = await eventsRepository.getSingleEventById(id);
//   if (result.rows.length === 0) {
//     throw new AppError(404, "event not found");
//   }

//   const event = result.rows[0];
//   // console.log("event", event);
//   return {
//     id: event.id,
//     title: event.title,
//     description: event.description,
//     category: event.category,
//     date: event.date,
//     location: event.location,
//     total_seats: event.total_seats,
//     available_seats: event.available_seats,
//     price: event.price,
//     organizer_id: event.organizer_id,
//     organizer: {
//       id: event.organizer.id,
//       name: event.organizer.name,
//       email: event.organizer.email,
//     },
//     created_at: event.created_at,
//     updated_at: event.updated_at,
//   };
// };

// // update event
// const updateEvent = async (
//   payload: IUpdateEvent,
//   id: number,
//   userId: number,
//   userRole: string,
// ) => {
//   // 1. Check empty body
//   if (Object.keys(payload).length === 0) {
//     throw new AppError(400, "Request body cannot be empty");
//   }

//   // 2. Validate allowed fields
//   const allowedFields = [
//     "title",
//     "description",
//     "category",
//     "date",
//     "location",
//     "total_seats",
//     "price",
//   ];

//   const invalidFields = Object.keys(payload).filter(
//     (field) => !allowedFields.includes(field),
//   );

//   if (invalidFields.length > 0) {
//     throw new AppError(400, "Invalid update fields");
//   }

//   // 3. Check event exists
//   const eventResult = await eventsRepository.getSingleEventById(id);

//   if (eventResult.rows.length === 0) {
//     throw new AppError(404, "Event not found");
//   }

//   const event = eventResult.rows[0];

//   // 4. Check organizer role
//   if (userRole !== "organizer") {
//     throw new AppError(403, "Only organizers can update events");
//   }

//   // 5. Check ownership
//   if (Number(event.organizer_id) !== Number(userId)) {
//     throw new AppError(403, "You are not the owner of this event");
//   }

//   // 6. Calculate available seats
//   let availableSeats: number | undefined;

//   if (payload.total_seats !== undefined) {
//     if (!Number.isInteger(payload.total_seats) || payload.total_seats <= 0) {
//       throw new AppError(400, "Total seats must be a positive integer");
//     }

//     const sold = await eventsRepository.getConfirmedTickets(id);

//     availableSeats = payload.total_seats - sold;

//     if (availableSeats < 0) {
//       throw new AppError(
//         400,
//         "Total seats cannot be less than tickets already sold",
//       );
//     }
//   }

//   // 7. Update event
//   const result = await eventsRepository.updateEvent(
//     payload,
//     id,
//     availableSeats,
//   );

//   return result.rows[0];
// };

// // delete event
// const deleteEvent = async (id: number, userId: number, role: string) => {
//   // 1. Check event exists
//   const eventResult = await eventsRepository.getSingleEventById(id);

//   if (eventResult.rows.length === 0) {
//     throw new AppError(404, "Event not found");
//   }

//   const event = eventResult.rows[0];
//   // 2. Check organizer role
//   if (role !== "organizer") {
//     throw new AppError(403, "Only organizers can delete events");
//   }

//   // 3. Check ownership
//   if (Number(event.organizer_id) !== Number(userId)) {
//     throw new AppError(403, "You are not the owner of this event");
//   }

//   // delete event
//   await eventsRepository.deleteEvent(id);
//   return null;
// };

// export const eventsService = {
//   createEvent,
//   getAllEvents,
//   getSingleEventById,
//   updateEvent,
//   deleteEvent,
// };
