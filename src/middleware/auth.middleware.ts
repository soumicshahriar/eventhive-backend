import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { pool } from "../config/db";
import { config } from "../config/env";

type userRoles = "organizer" | "attendee";
const authMiddleware = (...roles: userRoles[]) => {
  // console.log(roles);
  // return async (req: Request, res: Response, next: NextFunction) => {
  //   try {
  //     // get the token
  //     const authHeader = req?.headers?.authorization;
  //     if (!authHeader) {
  //       throw new AppError(401, "Unauthorized: Token is required");
  //     }
  //     // get token
  //     const token = authHeader.startsWith("Bearer ")
  //       ? authHeader.slice(7).trim()
  //       : authHeader.trim();
  //     if (!token) {
  //       throw new AppError(401, "Invalid authorization header");
  //     }
  //     // decode
  //     const decode = jwt.verify(token, config.JWT_SECRET) as JwtPayload;
  //     // verify user to the db exists or not
  //     const user = await pool.query(`SELECT * FROM users WHERE email=$1`, [
  //       decode.email,
  //     ]);
  //     if (user.rows.length === 0) {
  //       throw new AppError(401, "User no longer exists");
  //     }
  //     req.user = decode as JwtPayload;
  //     // roles validation
  //     if (roles.length && !roles.includes(user.rows[0].role)) {
  //       throw new AppError(400, "Unauthorized Access");
  //     }
  //     next();
  //   } catch (error) {
  //     throw error;
  //   }
  // };
};

export default authMiddleware;
