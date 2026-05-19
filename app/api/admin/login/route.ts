import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  const body = await req.json();
  const { username, password } = body;

  console.log("LOGIN BODY:", body); // 🔥 DEBUG

  if (username !== "vanya" || password !== "Vanya@2010") {
    return NextResponse.json(
      { success: false, message: "Invalid credentials" },
      { status: 401 }
    );
  }

  const token = jwt.sign(
    { user: "admin" },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1d" }
  );

  const res = NextResponse.json({ success: true });

  res.cookies.set("token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });

  return res;
}