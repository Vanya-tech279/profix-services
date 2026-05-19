"use client";

import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.message) {
      setError("Please fill all fields.");
      setSuccess("");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess("✅ Enquiry submitted successfully!");

        setForm({
          name: "",
          phone: "",
          message: "",
        });
      } else {
        setError("❌ Submission failed.");
      }
    } catch (error) {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-16 bg-linear-to-b from-white to-blue-50"
    >

      {/* Glow background */}
      <div className="absolute -top-40 -right-40 w-72 h-72 sm:w-96 sm:h-96 bg-blue-200 blur-3xl opacity-40 rounded-full" />
      <div className="absolute -bottom-40 -left-40 w-72 h-72 sm:w-96 sm:h-96 bg-blue-300 blur-3xl opacity-30 rounded-full" />

      <div className="relative max-w-3xl mx-auto bg-white/80 backdrop-blur-xl border border-gray-200 p-6 sm:p-8 md:p-14 rounded-3xl shadow-2xl">

        {/* Header */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-blue-950 leading-tight">
          Contact Us
        </h2>

        <p className="text-center text-gray-600 mt-4 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Need plumbing or electrical help? Send us your enquiry and we’ll respond quickly.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 sm:gap-6 mt-8 md:mt-10"
        >

          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-black text-sm sm:text-base"
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-black text-sm sm:text-base"
          />

          <textarea
            placeholder="Describe your issue..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full p-4 rounded-xl border border-gray-300 h-36 sm:h-40 focus:ring-2 focus:ring-blue-500 outline-none text-black text-sm sm:text-base"
          />

          {/* Messages */}
          {error && (
            <p className="text-red-500 font-medium text-center text-sm sm:text-base">
              {error}
            </p>
          )}

          {success && (
            <p className="text-green-600 font-medium text-center animate-pulse text-sm sm:text-base">
              {success}
            </p>
          )}

          {/* Button */}
          <button
            disabled={loading}
            className={`w-full py-4 rounded-xl font-semibold transition text-white text-sm sm:text-base ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 hover:scale-[1.02]"
            }`}
          >
            {loading ? "Submitting..." : "Submit Enquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}