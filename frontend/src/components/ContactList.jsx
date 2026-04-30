import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ContactContext } from "../context/ContactContext";
import SearchBar from "../components/SearchBar";
import ContactList from "../components/ContactList";

const ViewContactsPage = () => {
  const { contacts, removeContact } = useContext(ContactContext);
  const [search, setSearch] = useState("");

  // Filter by ID
  const filteredContacts = contacts.filter((c) =>
    c._id.toLowerCase().includes(search.toLowerCase()),
  );

  const handleUpdate = (contact) => {
    // TODO: open modal or navigate to update form
    console.log("Update contact:", contact);
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-green-600">All Contacts</h2>
        <Link
          to="/"
          className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          ← Back
        </Link>
      </div>

      <SearchBar search={search} setSearch={setSearch} />

      <ContactList
        contacts={filteredContacts}
        onDelete={removeContact}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default ViewContactsPage;
