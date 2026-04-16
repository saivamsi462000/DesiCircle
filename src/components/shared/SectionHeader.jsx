export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">{eyebrow}</div>
      <h2 className="mt-2 text-4xl font-black tracking-tight text-slate-900">{title}</h2>
      {description ? <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{description}</p> : null}
    </div>
  );
}
