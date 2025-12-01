import React from 'react';
export default function DealerTable({ dealers, onView, onEdit, onDelete, sorting, setSorting }) {
  return (
    <div className="overflow-x-auto bg-white rounded border">
      <table className="min-w-full table-auto">
        <thead>
          <tr className="text-left text-sm bg-gray-50">
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3 cursor-pointer" onClick={() => {
              if (sorting === 'asc') setSorting('desc');
              else if (sorting === 'desc') setSorting(null);
              else setSorting('asc');
            }}>
              <span className="font-medium text-indigo-600">Dealer Name</span> {sorting === 'asc' ? '↑' : sorting === 'desc' ? '↓' : ''}
            </th>
            <th className="px-4 py-3">Location</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {dealers.map((d) => (
            <tr key={d.id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-3 text-pink-600 font-semibold">{d.id}</td>
              <td className="px-4 py-3 text-indigo-700">{d.name}</td>
              <td className="px-4 py-3 text-yellow-600">{d.location}</td>
              <td className="px-4 py-3 text-gray-700">{d.contact}</td>
              <td className={`px-4 py-3 ${d.status === 'Active' ? 'text-green-600' : 'text-red-600'}`}>{d.status}</td>
              <td className="px-4 py-3 space-x-2">
                <button onClick={() => onView(d)} className="px-2 py-1 border rounded">View</button>
                <button onClick={() => onEdit(d)} className="px-2 py-1 border rounded">Edit</button>
                <button onClick={() => onDelete(d)} className="px-2 py-1 border rounded text-red-600">Delete</button>
              </td>
            </tr>
          ))}
          {dealers.length === 0 && (
            <tr><td colSpan={6} className="p-6 text-center text-gray-500">No dealers found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
