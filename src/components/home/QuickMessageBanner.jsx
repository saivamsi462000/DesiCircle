export default function QuickMessageBanner({ messageText }) {
  if (!messageText) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-6">
      <div className="rounded-[24px] border border-orange-100 bg-white p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)]">
        <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">Quick message</div>
        <div className="mt-3 text-base leading-8 text-slate-700">{messageText}</div>
      </div>
    </section>
  );
}
