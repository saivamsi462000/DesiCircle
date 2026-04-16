import SectionHeader from '../shared/SectionHeader';

export default function ServicesSection({ categories, setActiveTab, setActiveCategory }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-6">
      <SectionHeader eyebrow="Core services" title="Everything you need in one trusted platform" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((item) => (
          <div key={item.key} className="rounded-[26px] border border-orange-100 bg-white p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_22px_46px_rgba(15,23,42,0.08)]">
            <div className="text-3xl">{item.icon}</div>
            <div className="mt-3 text-2xl font-black text-slate-900">{item.title}</div>
            <div className="mt-3 text-sm leading-7 text-slate-600">{item.text}</div>
            <button
              onClick={() => {
                setActiveTab('discover');
                setActiveCategory(item.key);
              }}
              className="mt-5 text-sm font-extrabold text-orange-600 transition hover:text-orange-700"
            >
              Explore Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
