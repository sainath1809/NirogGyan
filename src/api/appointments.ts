// src/api/appointments.ts

import { Appointment } from "../types";

const API_BASE = "http://localhost:5000"; // Backend URL

export async function createAppointment(appointment: Appointment) {
  const response = await fetch(`${API_BASE}/appointments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(appointment),
  });

  if (!response.ok) {
    throw new Error("Failed to create appointment");
  }

  const data = await response.json();
  return data;
}

export async function getAppointments(): Promise<Appointment[]> {
  const response = await fetch(`${API_BASE}/appointments`);
  if (!response.ok) {
    throw new Error("Failed to fetch appointments");
  }
  return response.json();
}
