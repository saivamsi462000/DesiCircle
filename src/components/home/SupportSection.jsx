import SectionHeader from '../shared/SectionHeader';

export default function SupportSection({ supportCards }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-6">
      <div className="rounded-[30px] border border-orange-100 bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.06)]">
        <SectionHeader eyebrow="Support" title="We’re here to help" description="Get help with account access, posting, premium membership, safety concerns, or general questions about using DesiCircle." />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {supportCards.map((item) => (
            <div key={item.title} className="rounded-[22px] border border-orange-100 bg-[#fffaf5] p-5">
              <div className="text-xl font-black text-slate-900">{item.title}</div>
              <div className="mt-2 text-sm leading-6 text-slate-600">{item.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
