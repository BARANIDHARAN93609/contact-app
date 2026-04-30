import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import CreateContactPage from "./pages/CreateContactPage";
import ViewContactsPage from "./pages/ViewContactsPage";
import { Toaster } from "react-hot-toast";
import UpdateContactPage from "./pages/UpdateContactPage";
import About from "./pages/About";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 flex flex-col">
        <header className="bg-linear-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
          <div className="container mx-auto flex justify-between items-center px-6 py-4">
            {/* Logo + Title */}
            <div className="flex items-center space-x-3">
              <img
                src="vite.svg"
                alt="Logo"
                className="h-10 w-10 rounded-full border-2 border-white shadow-md"
              />
              <h1 className="text-2xl font-bold tracking-wide">
                Contact Manager
              </h1>
            </div>
            <nav className="flex space-x-4">
              <Link
                to="/"
                className="px-4 py-2 rounded-md bg-white text-blue-600 font-semibold shadow hover:bg-blue-100 transition"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="px-4 py-2 rounded-md bg-white text-blue-600 font-semibold shadow hover:bg-blue-100 transition"
              >
                About
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-grow[1] p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreateContactPage />} />
            <Route path="/view" element={<ViewContactsPage />} />
            <Route path="/update/:id" element={<UpdateContactPage />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="bg-gray-800 text-gray-200 text-center py-3">
          <p>© 2026 Contact Manager App</p>
        </footer>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
