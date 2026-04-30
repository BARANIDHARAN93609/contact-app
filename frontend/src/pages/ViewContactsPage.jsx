import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ContactContext } from "../context/ContactContext";
import Swal from "sweetalert2";

const ViewContactsPage = () => {
  const { contacts, removeContact } = useContext(ContactContext);
  const [search, setSearch] = useState("");

  const normalize = (val) => val?.toString().toLowerCase() || "";

  const filteredContacts = contacts.filter((c) => {
    const searchTerm = search.trim().toLowerCase();
    if (!searchTerm) return true;

    return (
      normalize(c.fname).includes(searchTerm) ||
      normalize(c.lname).includes(searchTerm) ||
      normalize(c.loc).includes(searchTerm) ||
      normalize(c.number).includes(searchTerm)
    );
  });

  const handleDeleteClick = (contact) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Delete ${contact.fname} ${contact.lname}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#3b82f6",
      confirmButtonText: "Yes, delete",
    }).then((result) => {
      if (result.isConfirmed) {
        removeContact(contact._id);
        Swal.fire("Deleted!", "Contact removed.", "success");
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-blue-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-green-700">📋 All Contacts</h2>
        <Link
          to="/"
          className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
        >
          ← Back
        </Link>
      </div>

      {/* Search */}
      <div className="max-w-6xl mx-auto mb-8">
        <input
          type="text"
          placeholder="🔍 Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/70 backdrop-blur-lg border border-gray-300 rounded-xl px-5 py-3 shadow focus:outline-none focus:ring-2 focus:ring-green-400 transition"
        />
      </div>

      {/* Contact List */}
      <div className="max-w-6xl mx-auto grid gap-6">
        {filteredContacts.length > 0 ? (
          filteredContacts.map((contact) => (
            <div
              key={contact._id}
              className="bg-white/70 backdrop-blur-lg shadow-lg rounded-xl p-5 flex justify-between items-center hover:shadow-2xl hover:-translate-y-1 transition duration-300"
            >
              {/* Info */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {contact.fname} {contact.lname}
                </h3>
                <p className="text-gray-500 text-sm">{contact.loc}</p>
                <p className="text-gray-800 font-medium">{contact.number}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Link
                  to={`/update/${contact._id}`}
                  className="bg-yellow-400 text-white px-4 py-2 rounded-lg hover:bg-yellow-500 transition shadow"
                >
                  ✏️ Update
                </Link>

                <button
                  onClick={() => handleDeleteClick(contact)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition shadow"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          /* Empty State */
          <div className="text-center mt-20">
            <h3 className="text-2xl font-semibold text-gray-600 mb-3">
              No Contacts Found 😕
            </h3>
            <p className="text-gray-500 mb-6">
              Try adding new contacts or adjust your search.
            </p>

            <Link
              to="/create"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
            >
              ➕ Add Contact
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewContactsPage;
