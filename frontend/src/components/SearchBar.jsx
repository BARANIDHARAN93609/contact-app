import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search by Contact ID..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full border rounded px-3 py-2 mb-6 focus:outline-none focus:ring focus:ring-green-300"
    />
  );
};

export default SearchBar;
