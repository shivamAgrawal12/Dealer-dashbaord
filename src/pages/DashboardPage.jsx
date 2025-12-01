import React, { useEffect, useMemo, useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import DealerTable from "../components/DealerTable";
import DealerForm from "../components/DealerForm";
import { DEALERS } from "../data/dealers";

const validateEmail = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);
const validatePhone = (p) => /^\+?\d{7,15}$/.test(p.replace(/\s|-/g, ""));

function Modal({ open, mode = "view", initial = null, onClose, onSave }) {
  const overlayRef = useRef(null);
  const firstRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    setTimeout(() => firstRef.current?.focus(), 0);
    function onKey(e) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    return () => { prev?.focus(); document.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
      onMouseDown={(e) => { if (e.target === overlayRef.current) onClose(); }}
      aria-modal
      role="dialog"
    >
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-indigo-600">
            {mode === "view" ? "Dealer Details" : "Edit Dealer"}
          </h3>
          <div>
            <button onClick={onClose} className="text-sm px-3 py-1 border rounded">Close</button>
          </div>
        </div>

        {mode === "view" ? (
          <div className="bg-gray-50 p-4 rounded">
            <h4 className="text-xl font-bold text-indigo-700">{initial?.name}</h4>
            <div className="mt-2 text-sm space-y-1 text-gray-700">
              <div><strong>Location:</strong> {initial?.location}</div>
              <div><strong>Contact:</strong> {initial?.contact}</div>
              <div><strong>Email:</strong> {initial?.email}</div>
              <div><strong>Address:</strong> {initial?.address}</div>
              <div><strong>Hours:</strong> {initial?.hours}</div>
              <div><strong>Status:</strong> <span className={initial?.status === "Active" ? "text-green-600" : "text-red-600"}>{initial?.status}</span></div>
            </div>
          </div>
        ) : (
          <EditForm
            initial={initial}
            firstRef={firstRef}
            onCancel={onClose}
            onSave={onSave}
          />
        )}
      </div>
    </div>
  );
}

function EditForm({ initial = {}, firstRef, onSave, onCancel }) {
  const [form, setForm] = useState({ name: "", email: "", contact: "", location: "", address: "", hours: "", status: "Active", ...initial });
  const [touched, setTouched] = useState({});

  useEffect(() => setForm({ name: "", email: "", contact: "", location: "", address: "", hours: "", status: "Active", ...initial }), [initial]);

  const errors = useMemo(() => {
    const e = {};
    if (!form.name?.trim()) e.name = "Required";
    if (!validateEmail(form.email)) e.email = "Invalid email";
    if (!validatePhone(form.contact)) e.contact = "Invalid phone";
    return e;
  }, [form]);

  const valid = Object.keys(errors).length === 0 && form.name.trim();

  return (
    <form
      onSubmit={(ev) => { ev.preventDefault(); if (valid) onSave(form); }}
      className="space-y-3"
    >
      <div>
        <label className="block text-sm text-indigo-600">Dealer Name</label>
        <input
          ref={firstRef}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          onBlur={() => setTouched(s => ({ ...s, name: true }))}
          className="w-full px-3 py-2 border rounded"
        />
        {touched.name && errors.name && <div className="text-red-600 text-sm">{errors.name}</div>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm text-indigo-600">Email</label>
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} onBlur={() => setTouched(s => ({ ...s, email: true }))} className="w-full px-3 py-2 border rounded" />
          {touched.email && errors.email && <div className="text-red-600 text-sm">{errors.email}</div>}
        </div>
        <div>
          <label className="block text-sm text-indigo-600">Phone</label>
          <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} onBlur={() => setTouched(s => ({ ...s, contact: true }))} className="w-full px-3 py-2 border rounded" />
          {touched.contact && errors.contact && <div className="text-red-600 text-sm">{errors.contact}</div>}
        </div>
      </div>

      <div>
        <label className="block text-sm text-indigo-600">Location</label>
        <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3 py-2 border rounded" />
      </div>

      <div>
        <label className="block text-sm text-indigo-600">Address</label>
        <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 border rounded" />
      </div>

      <div className="flex items-center gap-2">
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="px-3 py-2 border rounded">
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <input value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} placeholder="Hours" className="px-3 py-2 border rounded flex-1" />
      </div>

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button>
        <button type="submit" disabled={!valid} className={`px-4 py-2 rounded ${!valid ? "bg-gray-300" : "bg-gradient-to-r from-indigo-500 to-pink-500 text-white"}`}>
          Save
        </button>
      </div>
    </form>
  );
}

/* ------------------ Dashboard Page ------------------ */
export default function DashboardPage() {
  const [dealers, setDealers] = useState(DEALERS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sorting, setSorting] = useState(null); // 'asc' | 'desc' | null
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  // modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("view"); // view / edit
  const [modalInitial, setModalInitial] = useState(null);

  // preview after create
  const [preview, setPreview] = useState(null);

  // computed filtered + sorted
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = dealers.filter(d => {
      if (statusFilter !== "All" && d.status !== statusFilter) return false;
      if (!q) return true;
      return d.name.toLowerCase().includes(q) || d.location.toLowerCase().includes(q);
    });

    if (sorting) {
      list = [...list].sort((a, b) => sorting === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
    }
    return list;
  }, [dealers, search, statusFilter, sorting]);

  useEffect(() => setPage(1), [search, statusFilter, sorting]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageSlice = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // handlers
  function openView(dealer) { setModalMode("view"); setModalInitial(dealer); setModalOpen(true); }
  function openEdit(dealer) { setModalMode("edit"); setModalInitial(dealer); setModalOpen(true); }
  function handleDelete(dealer) { if (confirm(`Delete ${dealer.name}?`)) setDealers(prev => prev.filter(d => d.id !== dealer.id)); }

  function handleModalSave(updated) {
    // If updated has id -> update, else create new
    if (updated.id) {
      setDealers(prev => prev.map(d => (d.id === updated.id ? { ...d, ...updated } : d)));
    } else {
      const next = { ...updated, id: Math.max(0, ...dealers.map(d => d.id)) + 1 };
      setDealers(prev => [next, ...prev]);
      setPreview(next);
    }
    setModalOpen(false);
  }

  function handleCreate(newDealer) {
    const next = { ...newDealer, id: Math.max(0, ...dealers.map(d => d.id)) + 1, status: "Active" };
    setDealers(prev => [next, ...prev]);
    setPreview(next);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="md:flex">
        <Sidebar />
        <div className="flex-1">
          <Header onCreate={() => { setModalMode("edit"); setModalInitial({}); setModalOpen(true); }} />

          <main className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-4 items-center">
              <div className="flex items-center gap-3">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name or location..."
                  className="px-3 py-2 border rounded shadow-sm w-full md:w-72"
                />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 border rounded">
                  <option>All</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
                <button
                  onClick={() => { if (sorting === "asc") setSorting("desc"); else if (sorting === "desc") setSorting(null); else setSorting("asc"); }}
                  className="px-3 py-2 rounded border text-sm"
                  title="Toggle sort by name"
                >
                  Sort: {sorting || "none"}
                </button>
              </div>

              <div className="flex items-center gap-4">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-1 border rounded"> Prev </button>
                <div className="px-3 py-1"> Page {page} of {totalPages} </div>
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="px-3 py-1 border rounded"> Next </button>
                <div className="text-sm text-indigo-600">Showing <span className="font-semibold">{filtered.length}</span> result(s)</div>
              </div>
            </div>

            <div>
              <DealerTable
                dealers={pageSlice}
                onView={openView}
                onEdit={openEdit}
                onDelete={handleDelete}
                sorting={sorting}
                setSorting={setSorting}
              />
            </div>
 
          </main>
        </div>
      </div>

      <Modal open={modalOpen} mode={modalMode} initial={modalInitial} onClose={() => setModalOpen(false)} onSave={handleModalSave} />
    </div>
  );
}
