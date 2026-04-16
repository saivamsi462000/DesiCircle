import { logoPath } from '../../utils/logo';

const highlights = [
  {
    icon: '🤝',
    title: 'Trusted Community',
    text: 'Built to help Indians across the USA connect, support each other, and grow together.',
  },
  {
    icon: '🇺🇸',
    title: 'USA-Wide Network',
    text: 'Discover people, listings, and opportunities across major cities and local communities.',
  },
  {
    icon: '💬',
    title: 'Useful Connections',
    text: 'Message people directly for rooms, rides, jobs, marketplace posts, and events.',
  },
];

export default function HeroSection({ recentPosts, setActiveTab, setShowPostModal }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.15),transparent_35%),radial-gradient(circle_at_top_right,rgba(15,118,110,0.14),transparent_32%)]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div className="fade-up">
          <div className="flex flex-col items-start gap-1">
            <img src={logoPath} alt="DesiCircle logo" className="h-16 w-auto object-contain" />
            <div className="text-sm font-semibold text-slate-600">Connecting Indians across the USA.</div>
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-slate-900 md:text-6xl">
            A modern community platform for Indians across the USA.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
            Find rooms, rides, jobs, events, marketplace deals, and meaningful connections through a polished,
            community-first platform designed to feel modern, trusted, and useful from day one.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => setActiveTab('discover')}
              className="rounded-2xl bg-orange-500 px-6 py-4 text-base font-bold text-white shadow-xl shadow-orange-200 transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Explore Community
            </button>
            <button
              onClick={() => setShowPostModal(true)}
              className="rounded-2xl border border-orange-200 bg-white px-6 py-4 text-base font-bold text-orange-600 shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:bg-orange-50"
            >
              Post Your Need
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-3xl border border-orange-100 bg-white p-5 shadow-[0_14px_36px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)]">
                <div className="text-2xl">{item.icon}</div>
                <div className="mt-3 text-xl font-extrabold text-slate-900">{item.title}</div>
                <div className="mt-2 text-sm leading-6 text-slate-600">{item.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="fade-up lg:pl-4">
          <div className="rounded-[30px] border border-orange-100 bg-white p-6 shadow-[0_22px_60px_rgba(15,23,42,0.08)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">Live Feed</div>
                <div className="mt-2 text-2xl font-black leading-tight text-slate-900">What’s happening now</div>
              </div>
              <div className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-extrabold text-orange-600">Live</div>
            </div>

            <div className="mt-5 space-y-3">
              {recentPosts.map((post, idx) => (
                <div key={idx} className="rounded-2xl border border-orange-100 bg-[#fffaf5] p-4 hover:shadow-sm transition">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-extrabold text-teal-700">{post.badge}</div>
                    <div className="text-xs text-slate-400">Now</div>
                  </div>
                  <div className="mt-1 text-base font-bold text-slate-900">{post.title}</div>
                  <div className="text-sm text-slate-600">{post.subtitle}</div>
                  <div className="mt-2 text-xs text-slate-500">📍 {post.location}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setActiveTab('discover');
                setTimeout(() => {
                  document.getElementById('listings-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 50);
              }}
              className="mt-5 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              View all listings
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
