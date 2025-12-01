import React, { useMemo, useState } from 'react';

const validateEmail = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);
const validatePhone = (p) => /^\+?\d{7,15}$/.test(p.replace(/\s|-/g, ''));

export default function DealerForm({ initial = null, onSubmit, submitLabel = 'Submit' }) {
  const [form, setForm] = useState(initial || { name: '', address: '', email: '', contact: '', hours: '', location: '', status: 'Active' });
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!validateEmail(form.email)) e.email = 'Invalid email';
    if (!validatePhone(form.contact)) e.contact = 'Invalid phone';
    return e;
  }, [form]);

  const valid = Object.keys(errors).length === 0 && form.name.trim();

  return (
    <form onSubmit={(ev) => { ev.preventDefault(); if (valid) onSubmit(form); }} className="border rounded p-4 bg-white space-y-3">
      <h3 className="font-semibold text-indigo-600">Dealer Profile</h3>
      <div>
        <label className="block text-sm text-pink-600">Dealer Name *</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} onBlur={() => setTouched({ ...touched, name: true })} className="w-full px-3 py-2 border rounded" />
        {touched.name && errors.name && <div className="text-red-600 text-sm">{errors.name}</div>}
      </div>

      <div>
        <label className="block text-sm text-pink-600">Address</label>
        <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 border rounded" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm text-pink-600">Email *</label>
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} onBlur={() => setTouched({ ...touched, email: true })} className="w-full px-3 py-2 border rounded" />
          {touched.email && errors.email && <div className="text-red-600 text-sm">{errors.email}</div>}
        </div>
        <div>
          <label className="block text-sm text-pink-600">Phone *</label>
          <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} onBlur={() => setTouched({ ...touched, contact: true })} className="w-full px-3 py-2 border rounded" />
          {touched.contact && errors.contact && <div className="text-red-600 text-sm">{errors.contact}</div>}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="px-3 py-2 border rounded flex-1" />
        <input placeholder="Hours" value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} className="px-3 py-2 border rounded w-48" />
      </div>

      <div className="flex items-center gap-2">
        <button type="submit" disabled={!valid} className={`px-4 py-2 rounded ${!valid ? 'bg-gray-300' : 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white'}`}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
