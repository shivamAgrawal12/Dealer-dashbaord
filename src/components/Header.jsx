import React from 'react';
export default function Header({ onCreate }) {
  return (
    <header className="bg-white border-b p-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-indigo-600">Dealers</h1>
        <p className="text-sm text-pink-600">Overview of all dealers</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onCreate}
          className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded shadow"
        >
          New Dealer
        </button>
      </div>
    </header>
  );
}
