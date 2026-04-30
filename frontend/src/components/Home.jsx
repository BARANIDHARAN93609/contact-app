import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-5xl font-extrabold text-blue-800 mb-4 drop-shadow-sm">
          Contact Manager
        </h1>
        <p className="text-gray-600 text-lg max-w-xl mx-auto">
          Organize, manage, and access your contacts بسهولة. Fast, simple, and
          efficient.
        </p>
      </div>

      {/* Action Cards */}
      <div className="flex flex-wrap justify-center gap-10 mb-16">
        {/* Create */}
        <Link
          to="/create"
          className="bg-white/70 backdrop-blur-lg border border-white/40 shadow-xl rounded-2xl p-8 w-72 transition transform hover:-translate-y-2 hover:shadow-2xl hover:scale-105 duration-300"
        >
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            ➕ Create Contact
          </h2>
          <p className="text-gray-600">
            Add new contacts quickly with essential details.
          </p>
        </Link>

        {/* View */}
        <Link
          to="/view"
          className="bg-white/70 backdrop-blur-lg border border-white/40 shadow-xl rounded-2xl p-8 w-72 transition transform hover:-translate-y-2 hover:shadow-2xl hover:scale-105 duration-300"
        >
          <h2 className="text-2xl font-semibold text-green-600 mb-3">
            📋 View Contacts
          </h2>
          <p className="text-gray-600">
            Search, update, and manage your saved contacts.
          </p>
        </Link>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl text-center mb-16">
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="font-semibold text-lg text-blue-700 mb-2">
            ⚡ Fast Access
          </h3>
          <p className="text-gray-600 text-sm">
            Instantly find contacts with smooth performance.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="font-semibold text-lg text-purple-700 mb-2">
            🔍 Smart Search
          </h3>
          <p className="text-gray-600 text-sm">
            Quickly search and filter your contact list.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="font-semibold text-lg text-green-700 mb-2">
            🛠 Easy Management
          </h3>
          <p className="text-gray-600 text-sm">
            Update or delete contacts with ease.
          </p>
        </div>
      </div>

      {/* Footer */}
      <p className="text-gray-500 text-sm opacity-70">
        Built with React ⚛️ | Simple Contact Management App
      </p>
    </div>
  );
};

export default Home;
