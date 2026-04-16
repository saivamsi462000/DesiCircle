import SectionHeader from '../shared/SectionHeader';

export default function CitiesSection({ cityCards }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-6">
      <SectionHeader eyebrow="Popular cities" title="Explore community by city" />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cityCards.map((city) => (
          <div key={city.name} className="rounded-[24px] border border-orange-100 bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)] transition hover:-translate-y-1">
            <div className="text-xl font-black text-slate-900">{city.name}</div>
            <div className="mt-2 text-sm leading-6 text-slate-600">{city.note}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
