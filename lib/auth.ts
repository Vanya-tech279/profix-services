import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function verifyAdmin() {
  const cookieStore = await cookies(); // ✅ FIX HERE
  const token = cookieStore.get("token");

  if (!token) return false;

  try {
    jwt.verify(token.value, process.env.JWT_SECRET || "secret");
    return true;
  } catch {
    return false;
  }
}