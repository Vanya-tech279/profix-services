import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await connectDB();

    await Lead.create({
      name: body.name,
      phone: body.phone,
      message: body.message,
    });

    return NextResponse.json({
      success: true,
      message: "Enquiry saved successfully",
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 }
    );
  }
}