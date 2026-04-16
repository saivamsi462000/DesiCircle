import SectionHeader from '../shared/SectionHeader';

export default function InboxSection({ messages }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-6">
      <div className="rounded-[30px] border border-orange-100 bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <SectionHeader eyebrow="Inbox" title="Messages" description="View the messages you have sent about rooms, rides, jobs, marketplace items, and events." />
          </div>
          <div className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-orange-600">
            {messages.length} {messages.length === 1 ? 'message' : 'messages'}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {messages.length > 0 ? (
            messages.map((msg) => (
              <div key={msg.id} className="rounded-[22px] border border-orange-100 bg-[#fffaf5] p-5 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-lg font-black text-slate-900">{msg.from}</div>
                    <div className="mt-2 text-sm leading-7 text-slate-600">{msg.text}</div>
                  </div>
                  <div className="shrink-0 text-xs font-semibold text-slate-400">{msg.time}</div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-[22px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
              No messages yet. Tap any listing’s Message button to start your inbox.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
