// import type { Request, Response } from "express";
// import { eventsService } from "./event.service";
// import { AppError } from "../../utils/AppError";

// const createEvent = async (req: Request, res: Response) => {
//   const organizerId = Number(req?.user?.id);
//   if (!organizerId) {
//     throw new AppError(400, "Missing Id");
//   }
//   const result = await eventsService.createEvent(req.body, organizerId);
//   res.status(201).json({
//     success: true,
//     message: "Event created successfully",
//     data: result.rows[0],
//   });
// };

// // get all events
// const getAllEvents = async (req: Request, res: Response) => {
//   try {
//     // get the params
//     const search = req.query.search as string | undefined;

//     const result = await eventsService.getAllEvents(search);

//     if (result.rows.length === 0) {
//       return res.status(200).json({
//         data: result.rows,
//       });
//     }
//     res.status(200).json({
//       status: true,
//       success: "Events retrieved successfully",
//       data: result.rows,
//     });
//   } catch (error) {
//     throw error;
//   }
// };

// // get single event by id
// const getSingleEventById = async (req: Request, res: Response) => {
//   const id = Number(req?.params?.id);

//   if (!Number.isInteger(id) || id <= 0) {
//     throw new AppError(400, "Invalid event ID");
//   }

//   const result = await eventsService.getSingleEventById(id);
//   res.status(200).json({
//     success: true,
//     message: "Event retrieved successfully",
//     data: result,
//   });
// };

// // update event
// const updateEvent = async (req: Request, res: Response) => {
//   const id = Number(req?.params?.id);

//   if (!Number.isInteger(id) || id <= 0) {
//     throw new AppError(400, "Invalid event ID");
//   }

//   const result = await eventsService.updateEvent(
//     req.body,
//     id,
//     req?.user?.id,
//     req?.user?.role,
//   );

//   res.status(200).json({
//     success: true,
//     message: "Event updated successfully",
//     data: result,
//   });
// };

// // delete event
// const deleteEvent = async (req: Request, res: Response) => {
//   const id = Number(req.params.id);
//   if (!Number.isInteger(id)) {
//     throw new AppError(400, "Invalid event ID");
//   }

//   const result = await eventsService.deleteEvent(
//     id,
//     req?.user?.id,
//     req?.user?.role,
//   );

//   res.status(200).json({
//     success: true,
//     message: "Event deleted successfully",
//     data: result,
//   });
// };

// export const eventsController = {
//   createEvent,
//   getAllEvents,
//   getSingleEventById,
//   updateEvent,
//   deleteEvent,
// };
