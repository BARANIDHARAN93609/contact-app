import React, { createContext, useState, useEffect } from "react";
import { getContacts, deleteContact } from "../api/contactApi";

export const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const { data } = await getContacts();
    setContacts(data.payload);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const removeContact = async (id) => {
    await deleteContact(id);
    setContacts((prev) => prev.filter((c) => c._id !== id)); // immediate UI update
  };

  return (
    <ContactContext.Provider value={{ contacts, fetchContacts, removeContact }}>
      {children}
    </ContactContext.Provider>
  );
};
