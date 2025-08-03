// src/pages/AppointmentsList.tsx
import React, { useEffect, useState } from "react";
import { Appointment } from "../types";

const AppointmentsList: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await fetch("http://localhost:5000/appointments");
        const data = await res.json();

        if (data.success) {
          setAppointments(data.appointments);
        } else {
          setError("Failed to fetch appointments.");
        }
      } catch (err) {
        setError("Server error.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const handleCancel = async (id?: string) => {
    if (!id) return;

    const confirm = window.confirm("Are you sure you want to cancel?");
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:5000/appointments/${id}`, {
        method: "DELETE",
      });

      const result = await res.json();

      if (result.success) {
        setAppointments((prev) => prev.filter((appt) => appt._id !== id));
      } else {
        alert("Failed to delete.");
      }
    } catch (err) {
      alert("Server error.");
    }
  };

  if (loading) return <p className="p-4">Loading...</p>;
  if (error) return <p className="p-4 text-red-500">{error}</p>;
  if (appointments.length === 0) return <p className="p-4">No appointments found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Appointments</h1>
      <div className="space-y-4">
        {appointments.map((appt) => (
          <div key={appt._id} className="border p-4 rounded shadow">
            <p><strong>Name:</strong> {appt.name}</p>
            <p><strong>Email:</strong> {appt.email}</p>
            <p><strong>Date:</strong> {appt.date}</p>
            <p><strong>Time:</strong> {appt.time}</p>
            <p><strong>Reason:</strong> {appt.reason}</p>
            <button
              onClick={() => handleCancel(appt._id)}
              className="mt-2 text-red-600 hover:underline"
            >
              Cancel
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppointmentsList;
