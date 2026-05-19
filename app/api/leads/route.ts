import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookieStore = await cookies();
const auth = cookieStore.get("admin-auth");

    if (!auth || auth.value !== "true") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const leads = await Lead.find().sort({ _id: -1 });

    return NextResponse.json({
      success: true,
      leads,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error fetching leads" },
      { status: 500 }
    );
  }
}