import jwt, { type SignOptions } from "jsonwebtoken";
import { AppError } from "../../utils/AppError";
import type { ISingup } from "./auth.interface";
import { authRepository } from "./auth.repository";
import bcrypt from "bcrypt";
import { config } from "../../config/env";

// sign up
const signup = async (payload: ISingup) => {
  // check the email already registered or not
  const existingUser = await authRepository.findUserByEmail(payload.email);
  // console.log(existingUser);
  if (existingUser) {
    throw new AppError(409, "email already registered");
  }

  // hash the password before storing it
  const hashedPassword = await bcrypt.hash(payload?.password, 10);

  // roles allowed validation
  const allowedRoles = ["attendee", "organizer"];

  if (payload.role && !allowedRoles.includes(payload?.role)) {
    throw new AppError(400, "invalid role");
  }
  const userData = {
    ...payload,
    password: hashedPassword,
  };

  try {
    const result = await authRepository.createUser(userData);
    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// login
const login = async (payload: { email: string; password: string }) => {
  // console.log("service", payload);
  const loggedUser = await authRepository.findUserByEmail(payload?.email);
  // console.log(loggedUser);

  // check email
  if (!loggedUser) {
    throw new AppError(401, "Invalid email or password");
  }

  // if user exists then compare password
  const password = await bcrypt.compare(payload.password, loggedUser?.password);

  if (!password) {
    throw new AppError(401, "Invalid email or password");
  }

  // generate token
  const jwtPayload = {
    id: loggedUser?.id,
    name: loggedUser?.name,
    email: loggedUser?.email,
    role: loggedUser?.role,
  };

  const options: SignOptions = {
    expiresIn: config.JWT_EXPIRES_IN as NonNullable<
      jwt.SignOptions["expiresIn"]
    >,
  };
  const token = jwt.sign(jwtPayload, config.JWT_SECRET, options);

  if (!token) {
    throw new AppError(401, "Invalid JWT token");
  }

  // remove password from the user
  delete loggedUser?.password;
  delete loggedUser?.created_at;
  delete loggedUser?.updated_at;

  return {
    token,
    user: loggedUser,
  };
};

export const authService = {
  signup,
  login,
};
