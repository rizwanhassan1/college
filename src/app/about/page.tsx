"use client";
import React from "react";

const About = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-blue-700">About Our College</h2>
      <p className="text-gray-700">
        Our college is one of the leading institutions in the region, providing quality education
        in science, arts, and commerce streams. We aim to build future leaders with knowledge,
        integrity, and innovation.
      </p>
      <img
        src="co.jpg"
        alt="About College"
        className="rounded-2xl shadow-lg w-full max-w-2xl"
      />
    </div>
  );
};

export default About;
