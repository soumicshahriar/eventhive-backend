// import { Router } from "express";
// import { eventsController } from "./event.controller";
// import authMiddleware from "../../middleware/auth.middleware";

// const router = Router();

// const roles = {
//   organizer: "organizer",
//   attendee: "attendee",
// } as const;

// // create events
// router.post("/", authMiddleware(roles.organizer), eventsController.createEvent);

// // get all events with search query
// router.get("/", eventsController.getAllEvents);

// // get single event by id
// router.get("/:id", eventsController.getSingleEventById);

// // update event by id
// router.patch(
//   "/:id",
//   authMiddleware(roles.organizer),
//   eventsController.updateEvent,
// );

// // delete event by id
// router.delete(
//   "/:id",
//   authMiddleware(roles.organizer),
//   eventsController.deleteEvent,
// );

// export const eventRoute = router;
