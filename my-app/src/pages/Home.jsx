import React, { useState } from "react";

function Home() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-center text-2xl font-semibold text-gray-700 mb-6">User Management</h2>
        <button
          onClick={() => setIsAdmin(!isAdmin)}
          className="w-full py-2 bg-blue-500 text-white rounded-md hover:bg-blue-700 transition duration-300 mb-4"
        >
          Toggle Role
        </button>
        <h3 className="text-center text-xl font-medium text-gray-600">
          {isAdmin ? "Admin Panel" : "User Panel"}
        </h3>
      </div>
    </div>
  );
}

export default Home;
