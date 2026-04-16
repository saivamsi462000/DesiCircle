export default function ListingCard({ post, activeCategory, isSaved, onSaveToggle, actionButton }) {
  return (
    <div className="rounded-[26px] border border-orange-100 bg-white p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)] transition hover:-translate-y-1">
      <div className="inline-flex rounded-full bg-teal-50 px-3 py-1.5 text-xs font-extrabold text-teal-700">{post.badge}</div>
      <div className="mt-4 text-2xl font-black text-slate-900">{post.title}</div>
      <div className="mt-2 font-semibold text-orange-600">{post.subtitle}</div>
      <div className="mt-4 text-sm text-slate-500">📍 {post.location}</div>

      {activeCategory === 'rides' && (
        <>
          <div className="mt-2 text-sm text-slate-600">Pickup: {post.pickup}</div>
          <div className="text-sm text-slate-600">Drop: {post.dropoff}</div>
          <div className="text-sm text-slate-600">Time: {post.timing}</div>
          <div className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-extrabold ${post.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
            {post.active ? 'Active now' : 'Currently inactive'}
          </div>
        </>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {actionButton}
        <button
          onClick={onSaveToggle}
          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
        >
          {isSaved ? 'Saved' : 'Save'}
        </button>
      </div>
    </div>
  );
}
