import React from 'react';
export default function Sidebar() {
  return (
    <aside className="bg-white border-r w-64 hidden md:block">
      <div className="p-6">
        <h2 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-400">Dealer Admin</h2>
        <p className="text-sm text-indigo-600">Manage dealers & profiles</p>
      </div>
      <nav className="px-4">
        <ul className="space-y-2">
          <li className="py-2 px-3 rounded hover:bg-gray-100 text-indigo-700">Dashboard</li>
          <li className="py-2 px-3 rounded hover:bg-gray-100 text-pink-600">Dealers</li>
          <li className="py-2 px-3 rounded hover:bg-gray-100 text-yellow-600">Reports</li>
        </ul>
      </nav>
    </aside>
  );
}
