import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100 py-16 px-6">
      {/* Hero Section */}
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-5xl font-extrabold text-blue-800 mb-4">
          About Contact Manager
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          A simple yet powerful way to organize your contacts efficiently. Built
          with modern technologies to deliver speed, clarity, and ease of use.
        </p>
      </div>

      {/* Project Description */}
      <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl p-10 mb-16 transition hover:shadow-2xl">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">
          📘 Project Overview
        </h2>
        <p className="text-gray-700 leading-relaxed">
          This Contact Manager application allows users to store, manage, and
          organize their contacts in a clean and intuitive interface. It focuses
          on simplicity while maintaining powerful functionality like adding,
          editing, searching, and deleting contacts.
        </p>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-12">
          Why Choose This App?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              ⚡ Easy Management
            </h3>
            <p className="text-gray-600">
              Add, edit, and delete contacts effortlessly with a clean
              interface.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
            <h3 className="text-xl font-semibold text-purple-600 mb-3">
              🔍 Smart Search
            </h3>
            <p className="text-gray-600">
              Instantly find contacts using powerful search functionality.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              📱 Responsive Design
            </h3>
            <p className="text-gray-600">
              Works smoothly across mobile, tablet, and desktop devices.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
            <h3 className="text-xl font-semibold text-pink-600 mb-3">
              🚀 Scalable
            </h3>
            <p className="text-gray-600">
              Easily extend with APIs, authentication, and advanced features.
            </p>
          </div>
        </div>
      </div>

      {/* Extra Section (Vision / Future Scope) */}
      <div className="max-w-5xl mx-auto mt-20 bg-white shadow-lg rounded-2xl p-10 text-center">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">
          🌟 Future Improvements
        </h2>
        <p className="text-gray-600">
          This project can be expanded with cloud storage, user authentication,
          profile images, and real-time syncing to create a full-scale contact
          management system.
        </p>
      </div>

      {/* Footer */}
      <p className="text-center text-gray-500 mt-16 text-sm">
        Built with React ⚛️ & Tailwind CSS 💨
      </p>
    </div>
  );
};

export default About;
