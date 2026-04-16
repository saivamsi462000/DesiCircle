import ModalShell from '../shared/ModalShell';
import CloseButton from '../shared/CloseButton';

export default function PostModal({ show, form, setForm, onClose, onSubmit }) {
  if (!show) return null;

  return (
    <ModalShell maxWidth="max-w-2xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">Post your need</div>
          <h3 className="mt-2 text-3xl font-black text-slate-900">Tell the community what you need</h3>
          <div className="mt-2 text-sm text-slate-600">Share your request for housing, rides, jobs, marketplace items, or events in a clean popup flow.</div>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      <div className="mt-6 grid gap-3">
        <select className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-orange-300" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option value="rooms">Rooms</option>
          <option value="rides">Rides</option>
          <option value="jobs">Jobs</option>
          <option value="marketplace">Marketplace</option>
          <option value="events">Events</option>
        </select>
        <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-orange-300" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea className="min-h-[112px] rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-orange-300" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-orange-300" placeholder="Street Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-orange-300" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-orange-300" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
        </div>
        <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-orange-300" placeholder="ZIP Code" value={form.zipCode} onChange={(e) => setForm({ ...form, zipCode: e.target.value })} />
        <div className="mt-2 flex flex-wrap gap-3">
          <button onClick={onSubmit} className="rounded-2xl bg-orange-500 px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600">Publish Post</button>
          <button onClick={onClose} className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-bold text-slate-700 transition hover:bg-slate-50">Cancel</button>
        </div>
      </div>
    </ModalShell>
  );
}
