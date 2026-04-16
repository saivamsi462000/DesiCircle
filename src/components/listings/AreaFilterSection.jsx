export default function AreaFilterSection({ activeCategory, rideType, setRideType, selectedArea, setSelectedArea, areas }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-6">
      {activeCategory === 'rides' && (
        <div className="mb-4 flex gap-3">
          <button
            onClick={() => setRideType('need')}
            className={`px-4 py-2 rounded-xl text-sm font-bold ${rideType === 'need' ? 'bg-orange-500 text-white' : 'bg-white border'}`}
          >
            Need a Ride
          </button>
          <button
            onClick={() => setRideType('offer')}
            className={`px-4 py-2 rounded-xl text-sm font-bold ${rideType === 'offer' ? 'bg-orange-500 text-white' : 'bg-white border'}`}
          >
            Offer a Ride
          </button>
        </div>
      )}

      <div className="flex flex-col gap-5 rounded-[26px] border border-orange-100 bg-white p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)] md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">
            {activeCategory === 'rooms'
              ? 'Room area search'
              : rideType === 'need'
                ? 'Find drivers in your area'
                : 'Find ride seekers in your area'}
          </div>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
            {activeCategory === 'rooms'
              ? 'Select the area where you need a room'
              : rideType === 'need'
                ? 'Select your area to find active ride offers'
                : 'Select your area to find people who need rides'}
          </h2>
        </div>

        <div className="w-full max-w-sm">
          <select
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-orange-300"
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
          >
            <option value="">Select area</option>
            {areas.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
