"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

const handleLogin = async () => {
  const res = await fetch("/api/admin/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // 🔥 MUST
    },
    body: JSON.stringify({ username, password }),
  });

  if (res.ok) {
    router.push("/admin/dashboard");
  } else {
    alert("Invalid credentials");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-96">
        <h1 className="text-3xl font-bold text-blue-900 text-center mb-6">
          Admin Login
        </h1>

        <input
          className="w-full p-3 border mb-3 rounded"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="w-full p-3 border mb-5 rounded"
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-900 text-white p-3 rounded hover:bg-blue-800"
        >
          Login
        </button>
      </div>
    </div>
  );
}