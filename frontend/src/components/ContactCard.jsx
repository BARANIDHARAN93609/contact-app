import React from "react";
import { Link } from "react-router-dom";
const ContactCard = ({ contact, onDelete, onUpdate }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4 flex justify-between items-center">
      <div>
        <h3 className="text-lg font-semibold">
          {contact.fname} {contact.lname}
        </h3>
        <p className="text-gray-600">{contact.loc}</p>
        <p className="text-gray-800">ID: {contact._id}</p>
        <p className="text-gray-800">{contact.number}</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onDelete(contact._id)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
        >
          Delete
        </button>
        <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition">
          <Link to={`/update/${contact._id}`} className="block w-full h-full">
            Update
          </Link>
        </button>
      </div>
    </div>
  );
};

export default ContactCard;
