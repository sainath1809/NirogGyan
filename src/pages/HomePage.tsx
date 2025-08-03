// src/pages/HomePage.tsx
import React from 'react';

const HomePage = () => {
  return (
    <section className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-br from-blue-100 to-white px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-4">
          Welcome to NirogGyan
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-6">
          Book doctor appointments easily, manage your health records, and consult with experts from the comfort of your home.
        </p>
        <a
          href="/book"
          className="inline-block px-6 py-3 bg-blue-600 text-white text-lg font-semibold rounded-full shadow-md hover:bg-blue-700 transition"
        >
          Book an Appointment
        </a>
      </div>
    </section>
  );
};

export default HomePage;
