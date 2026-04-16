import ModalShell from '../shared/ModalShell';
import CloseButton from '../shared/CloseButton';

export default function PremiumModal({ show, onClose }) {
  if (!show) return null;

  return (
    <ModalShell maxWidth="max-w-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">Dating Premium</div>
          <h3 className="mt-2 text-3xl font-black text-slate-900">Activate Premium Membership</h3>
          <div className="mt-2 text-sm text-slate-600">Get premium access for $9.99/month.</div>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      <div className="mt-6">
        <div className="text-sm font-extrabold text-slate-900">Payment Methods</div>
        <div className="mt-3 flex flex-wrap gap-3">
          <button className="rounded-2xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-bold text-orange-600">Credit / Debit Card</button>
          <button className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700">Apple Pay</button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {['Visa', 'Mastercard', 'Discover', 'American Express', 'Chase', 'Chime'].map((brand) => (
            <span key={brand} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600">{brand}</span>
          ))}
        </div>
        <div className="mt-5 grid gap-3">
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="Cardholder Name" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="Card Number" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="MM/YY" />
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="CVV" />
          </div>
          <button className="rounded-2xl bg-orange-500 px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600">Activate Premium</button>
        </div>
      </div>
    </ModalShell>
  );
}
