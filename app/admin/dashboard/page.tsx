import { connectDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";

export default async function AdminDashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (!token) {
    redirect("/admin");
  }

  try {
    jwt.verify(token.value, process.env.JWT_SECRET || "secret");
  } catch {
    redirect("/admin");
  }

  await connectDB();
  const leads = await Lead.find().sort({ _id: -1 });

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-5xl font-bold text-blue-950 text-center">
        Admin Dashboard
      </h1>

      <div className="max-w-4xl mx-auto grid gap-6 mt-10">
        {leads.length > 0 ? (
          leads.map((lead: any) => (
            <div key={lead._id} className="bg-white p-6 rounded-xl shadow text-blue-900">
              <h2 className="text-2xl font-bold text-blue-900">
                {lead.name}
              </h2>
              <p>📞 {lead.phone}</p>
              <p>{lead.message}</p>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">
            No leads found
          </p>
        )}
      </div>
    </main>
  );
}