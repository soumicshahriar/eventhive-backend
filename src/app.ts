import express, { type Express, type Request, type Response } from "express";
import "dotenv/config";
import cors from "cors";
import { authRoute } from "./modules/auth/auth.route";
import { globalErrorHandler } from "./middleware/error.middleware";
import { eventRoute } from "./modules/event/event.route";
import { bookingRoute } from "./modules/booking/booking.route";
import { config } from "./config/env";

const app: Express = express();
export const port = config.PORT;

app.use(express.json());
app.use(cors());

// api use
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventRoute);
app.use("/api/v1/bookings", bookingRoute);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

// Centralized error handler
app.use(globalErrorHandler);

export default app;
