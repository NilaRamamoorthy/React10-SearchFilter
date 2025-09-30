import React, { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);         // full data
  const [filtered, setFiltered] = useState([]);   // filtered data
  const [search, setSearch] = useState("");       // search input

  useEffect(() => {
    // Fetch users when component mounts
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFiltered(data);
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // Update filtered list whenever search changes
  useEffect(() => {
    const results = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(results);
  }, [search, users]);

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg w-full max-w-xl">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">User Search</h2>

      {/* Input field */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded-lg mb-4 focus:ring focus:ring-blue-300 outline-none"
      />

      {/* Filtered List */}
      {filtered.length > 0 ? (
        <ul className="space-y-2">
          {filtered.map((user) => (
            <li
              key={user.id}
              className="p-3 border rounded-lg bg-gray-50 hover:bg-gray-100 transition"
            >
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No users found.</p>
      )}
    </div>
  );
}

export default UserList;
