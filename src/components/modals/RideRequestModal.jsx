import { CalendarDays, Clock3 } from 'lucide-react';
import ModalShell from '../shared/ModalShell';
import CloseButton from '../shared/CloseButton';

export default function RideRequestModal({ show, selectedRidePost, rideRequestForm, setRideRequestForm, isRideFormValid, onSubmit, onClose }) {
  if (!show || !selectedRidePost) return null;

  return (
    <ModalShell maxWidth="max-w-2xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">Ride request</div>
          <h3 className="mt-2 text-3xl font-black text-slate-900">Share your ride details</h3>
          <div className="mt-2 text-sm text-slate-600">Send a structured WhatsApp request for <span className="font-bold">{selectedRidePost.title}</span>.</div>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      <div className="mt-6 grid gap-3">
        <div className="text-xs text-red-500 font-semibold">* Required fields</div>
        <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="Your Name *" value={rideRequestForm.riderName} onChange={(e) => setRideRequestForm({ ...rideRequestForm, riderName: e.target.value })} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-1 text-xs font-bold text-slate-500">Pickup <span className="text-red-500">*</span></div>
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="Pickup" value={rideRequestForm.pickup} onChange={(e) => setRideRequestForm({ ...rideRequestForm, pickup: e.target.value })} />
          </div>
          <div>
            <div className="mb-1 text-xs font-bold text-slate-500">Dropoff <span className="text-red-500">*</span></div>
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="Dropoff" value={rideRequestForm.dropoff} onChange={(e) => setRideRequestForm({ ...rideRequestForm, dropoff: e.target.value })} />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="group rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition focus-within:border-orange-300 focus-within:bg-white focus-within:shadow-sm">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500"><CalendarDays className="h-4 w-4 text-orange-500" />Date *</div>
            <input type="date" className="w-full bg-transparent text-sm text-slate-900 outline-none" value={rideRequestForm.date} onChange={(e) => setRideRequestForm({ ...rideRequestForm, date: e.target.value })} />
          </div>
          <div className="group rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition focus-within:border-orange-300 focus-within:bg-white focus-within:shadow-sm">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500"><Clock3 className="h-4 w-4 text-orange-500" />Time *</div>
            <input type="time" className="w-full bg-transparent text-sm text-slate-900 outline-none" value={rideRequestForm.time} onChange={(e) => setRideRequestForm({ ...rideRequestForm, time: e.target.value })} />
          </div>
          <div className="group rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition focus-within:border-orange-300 focus-within:bg-white focus-within:shadow-sm">
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Riders *</div>
            <select className="w-full bg-transparent text-sm text-slate-900 outline-none" value={rideRequestForm.people} onChange={(e) => setRideRequestForm({ ...rideRequestForm, people: e.target.value })}>
              <option value="1">1 person</option>
              <option value="2">2 people</option>
              <option value="3">3 people</option>
              <option value="4">4+ people</option>
            </select>
          </div>
        </div>
        <textarea className="min-h-[100px] rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="Notes for the driver or rider (optional)" value={rideRequestForm.notes} onChange={(e) => setRideRequestForm({ ...rideRequestForm, notes: e.target.value })} />
        <div className="mt-2 flex flex-wrap gap-3">
          <button onClick={onSubmit} disabled={!isRideFormValid} className={`rounded-2xl px-5 py-4 text-sm font-extrabold text-white shadow-lg transition ${isRideFormValid ? 'bg-green-500 hover:bg-green-600' : 'bg-slate-300 cursor-not-allowed'}`}>Continue to WhatsApp</button>
          <button onClick={onClose} className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-bold text-slate-700 transition hover:bg-slate-50">Cancel</button>
        </div>
      </div>
    </ModalShell>
  );
}
