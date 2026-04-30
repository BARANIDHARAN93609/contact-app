import React, { useState, useEffect, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getContactById, updateContact } from "../api/contactApi";
import { ContactContext } from "../context/ContactContext";
import toast from "react-hot-toast";

const UpdateContactPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchContacts } = useContext(ContactContext);

  const [form, setForm] = useState({
    fname: "",
    lname: "",
    loc: "",
    number: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const { data } = await getContactById(id);
        setForm(data.payload);
      } catch (error) {
        toast.error("Failed to load contact");
      } finally {
        setLoading(false);
      }
    };
    fetchContact();
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.fname || !form.lname || !form.loc || !form.number) {
      toast.error("All fields are required!");
      return;
    }

    try {
      await updateContact(id, form);

      fetchContacts(); // ✅ instant UI update

      toast.success("Contact updated successfully!");
      navigate("/view");
    } catch (error) {
      toast.error("Failed to update contact");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600 text-lg">
        Loading contact...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-white to-orange-100 px-4">
      <div className="w-full max-w-lg bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl p-8 animate-fade-in">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-yellow-600">
            ✏️ Update Contact
          </h2>
          <Link
            to="/view"
            className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
          >
            ← Back
          </Link>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* First Name */}
          <input
            name="fname"
            value={form.fname}
            onChange={handleChange}
            placeholder="First Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />

          {/* Last Name */}
          <input
            name="lname"
            value={form.lname}
            onChange={handleChange}
            placeholder="Last Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />

          {/* Contact Type */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Contact Type
            </label>
            <select
              name="loc"
              value={form.loc}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            >
              <option value="mobileNumber">📱 Mobile Number</option>
              <option value="sim">📶 SIM</option>
              <option value="email">✉️ Email</option>
            </select>
          </div>

          {/* Value */}
          <input
            name="number"
            value={form.number}
            onChange={handleChange}
            placeholder="Phone Number or Email"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 rounded-lg font-semibold hover:scale-[1.02] hover:shadow-lg transition duration-200"
          >
            Update Contact
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Update your contact details easily ✨
        </p>
      </div>
    </div>
  );
};

export default UpdateContactPage;
