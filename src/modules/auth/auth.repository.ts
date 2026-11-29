import { pool } from "../../config/db";
import type { ISingup } from "./auth.interface";

const findUserByEmail = async (email: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    email,
  ]);
  // if (result.rows[0]?.password) {
  //   delete result.rows[0].password;
  // }

  return result.rows[0] || null;
};

// insert a new user into the database
const createUser = async (payload: ISingup) => {
  const result = await pool.query(
    `INSERT INTO users(name, email, password, role) VALUES($1, $2, $3, $4) RETURNING * `,
    [payload.name, payload.email, payload.password, payload.role ?? "attendee"],
  );
  delete result.rows[0].password;
  return result.rows[0];
};

export const authRepository = {
  findUserByEmail,
  createUser,
};
