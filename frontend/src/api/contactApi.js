import axios from "axios";

const API_URL = "http://localhost:5000/api/contact";
export const getContacts = () => axios.get(API_URL);
export const createContact = async (contactData) =>
  await axios.post(API_URL, contactData);
export const getContactById = (id) => axios.get(`${API_URL}/${id}`);
export const updateContact = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteContact = (id) => axios.delete(`${API_URL}/${id}`);
