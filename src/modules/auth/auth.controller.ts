import type { Request, Response } from "express";
import { authService } from "./auth.service";

// sign up
// const signup = async (req: Request, res: Response) => {
//   try {
//     const result = await authService.signup(req?.body);
//     res.status(201).json({
//       success: true,
//       message: "User registered successfully",
//       data: result,
//     });
//   } catch (error) {
//     throw error;
//   }
// };

// // login
// const login = async (req: Request, res: Response) => {
//   const result = await authService.login(req.body);
//   // console.log(result);
//   // console.log("form login", req.user);
//   res.status(201).json({
//     success: true,
//     message: "Login successful",
//     data: result,
//   });
// };

export const authController = {
  // signup,
  // login,
};
