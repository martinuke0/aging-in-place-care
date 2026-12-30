"use client";

import { useState } from "react";
import { addRequest } from "@/lib/store";

export default function RequestPage() {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ familyName: "", phone: "", city: "", needs: "", hours: "Part-time" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addRequest(form);
    setDone(true);
  };

  if (done) return (
    <div className="bg-white p-8 rounded-lg shadow text-center">
      <h2 className="text-2xl font-bold text-teal-600">Request Submitted</h2>
      <p className="mt-2">We'll match you with available caregivers shortly.</p>
    </div>
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Request Care</h1>
      <form onSubmit={submit} className="bg-white p-6 rounded-lg shadow max-w-lg space-y-4">
        <input required placeholder="Family / Contact Name" className="w-full border rounded px-3 py-2" value={form.familyName} onChange={e => setForm({...form, familyName: e.target.value})} />
        <input required placeholder="Phone" className="w-full border rounded px-3 py-2" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        <input required placeholder="City" className="w-full border rounded px-3 py-2" value={form.city} onChange={e => setForm({...form, city: e.target.value})} />
        <textarea required placeholder="Care needs (companion, personal care, meals, etc.)" className="w-full border rounded px-3 py-2" rows={3} value={form.needs} onChange={e => setForm({...form, needs: e.target.value})} />
        <select className="w-full border rounded px-3 py-2" value={form.hours} onChange={e => setForm({...form, hours: e.target.value})}>
          <option>Part-time</option>
          <option>Full-time</option>
          <option>Respite / Occasional</option>
          <option>Live-in</option>
        </select>
        <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded font-medium">Submit Request</button>
      </form>
    </div>
  );
}
