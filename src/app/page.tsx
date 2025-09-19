"use client";
import React from "react";

const Home = () => {
  return (
    <div className="text-center space-y-6">
      <h2 className="text-4xl font-bold text-blue-700">Welcome to Online College Admission</h2>
      <p className="text-lg text-gray-600">
        Apply online for admissions in our prestigious college for the upcoming academic session.
      </p>
      <img
        src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
        alt="College Campus"
        className="mx-auto rounded-2xl shadow-lg w-full max-w-2xl"
      />
      <button className="mt-6 px-6 py-3 bg-blue-700 text-white rounded-xl shadow-md hover:bg-blue-800">
        Apply Now
      </button>
    </div>
  );
};

export default Home;
