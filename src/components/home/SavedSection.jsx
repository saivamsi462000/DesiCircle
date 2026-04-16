import SectionHeader from '../shared/SectionHeader';

export default function SavedSection({ savedPosts, toggleSave }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-6">
      <div className="rounded-[30px] border border-orange-100 bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <SectionHeader eyebrow="Saved" title="Saved listings" description="View all the rooms, rides, jobs, marketplace items, and events you bookmarked." />
          </div>
          <div className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-orange-600">
            {savedPosts.length} {savedPosts.length === 1 ? 'saved item' : 'saved items'}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {savedPosts.length > 0 ? (
            savedPosts.map((post) => (
              <div key={`${post.title}-${post.location}`} className="rounded-[22px] border border-orange-100 bg-[#fffaf5] p-5 shadow-sm">
                <div className="inline-flex rounded-full bg-teal-50 px-3 py-1.5 text-xs font-extrabold text-teal-700">{post.badge}</div>
                <div className="mt-4 text-xl font-black text-slate-900">{post.title}</div>
                <div className="mt-2 text-sm font-semibold text-orange-600">{post.subtitle}</div>
                <div className="mt-3 text-sm text-slate-500">📍 {post.location}</div>
                {post.pickup && (
                  <>
                    <div className="mt-2 text-sm text-slate-600">Pickup: {post.pickup}</div>
                    <div className="text-sm text-slate-600">Drop: {post.dropoff}</div>
                    <div className="text-sm text-slate-600">Time: {post.timing}</div>
                  </>
                )}
                <div className="mt-5 flex gap-3">
                  <button onClick={() => toggleSave(post)} className="rounded-2xl border border-orange-300 bg-orange-50 px-4 py-3 text-sm font-bold text-orange-600 transition hover:bg-orange-100">
                    Remove Saved
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full rounded-[22px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
              No saved listings yet. Tap Save on any listing to keep it here.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
