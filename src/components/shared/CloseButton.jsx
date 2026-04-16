export default function CloseButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="h-10 w-10 rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50"
    >
      ✕
    </button>
  );
}
