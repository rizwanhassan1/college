"use client";
import React from "react";

const Contact = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-blue-700">Contact Us</h2>
      <p className="text-gray-700">Feel free to reach out for admission-related queries.</p>

      <form className="bg-white p-6 rounded-xl shadow-lg space-y-4 max-w-lg">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg"
        />
        <textarea
          placeholder="Message"
          className="w-full p-3 border rounded-lg"
          rows={4}
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
