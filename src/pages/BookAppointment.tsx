// src/pages/BookAppointment.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "../types";

const BookAppointment: React.FC = () => {
  const [formData, setFormData] = useState<Appointment>({
  name: "",
  email: "",           // ✅ Add this
  date: "",
  time: "",
  reason: "",
});


  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, date, time, reason } = formData;

    if (!name || !email || !date || !time || !reason) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (result.success) {
        navigate("/appointments");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Book an Appointment</h1>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />

        <input
  name="email"
  type="email"
  placeholder="Your Email"
  value={formData.email}
  onChange={handleChange}
  className="w-full border px-4 py-2 rounded"
/>

        <input
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />

        <input
          name="time"
          type="time"
          value={formData.time}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />

        <textarea
          name="reason"
          placeholder="Reason for Visit"
          value={formData.reason}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          disabled={loading}
        >
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </form>
    </div>
  );
};

export default BookAppointment;
