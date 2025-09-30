import React from "react";
import UserList from "./UserList";

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Search Filter</h1>
      <UserList />
    </div>
  );
}

export default App;
