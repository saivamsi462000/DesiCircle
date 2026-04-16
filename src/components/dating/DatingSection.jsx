import SectionHeader from '../shared/SectionHeader';

export default function DatingSection({ currentProfile, handleDatingSwipe, setShowPremiumModal }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="overflow-hidden rounded-[30px] border border-orange-100 bg-white shadow-[0_18px_48px_rgba(15,23,42,0.06)]">
          <img src={currentProfile.image} alt={currentProfile.name} className="h-[420px] w-full object-cover" />
          <div className="p-8">
            <SectionHeader eyebrow="Dating discovery" title={`${currentProfile.name}, ${currentProfile.age}`} />
            <div className="-mt-2 text-base font-semibold text-orange-600">{currentProfile.role}</div>
            <p className="mt-4 text-base leading-8 text-slate-600">{currentProfile.bio}</p>

            <div className="mt-8 flex items-center justify-center gap-6">
              <button onClick={handleDatingSwipe} className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white text-2xl shadow-md transition hover:scale-105 hover:bg-slate-50">❌</button>
              <button onClick={handleDatingSwipe} className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-2xl text-white shadow-lg shadow-orange-200 transition hover:scale-110 hover:bg-orange-600">❤️</button>
            </div>

            <div className="mt-4 text-center text-sm font-semibold text-teal-700">End-to-end encrypted member conversations</div>
          </div>
        </div>

        <div className="rounded-[30px] border border-orange-100 bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.06)]">
          <SectionHeader eyebrow="Dating premium" title="Upgrade to swipe and unlock premium dating" description="Swipe access, better profile visibility, premium matching, and private member conversations." />
          <div className="mt-4 font-extrabold text-orange-600">$9.99 / month • Cancel anytime</div>
          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={() => setShowPremiumModal(true)} className="rounded-2xl bg-orange-500 px-6 py-4 text-base font-extrabold text-white shadow-xl shadow-orange-200 transition hover:-translate-y-1 hover:bg-orange-600">Upgrade to Premium</button>
          </div>
          <div className="mt-3 text-sm font-semibold text-teal-700">End-to-end encrypted member conversations</div>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { title: 'Better Visibility', text: 'Appear in front of more relevant profiles.' },
              { title: 'Premium Swiping', text: 'Unlock swipe actions and premium matching.' },
              { title: 'Private Chats', text: 'Protected member conversations and safer discovery.' },
            ].map((item) => (
              <div key={item.title} className="rounded-[22px] border border-orange-100 bg-[#fffaf5] p-5">
                <div className="text-lg font-black text-slate-900">{item.title}</div>
                <div className="mt-2 text-sm leading-6 text-slate-600">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
