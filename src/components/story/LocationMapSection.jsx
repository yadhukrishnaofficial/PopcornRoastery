const locations = {
  Dubai: [
    "Store 1 - Lulu Hypermarket, Al Qusais",
    "Store 2 - Lulu Hypermarket, Al Qusais",
    "Store 3 - Lulu Hypermarket, Al Qusais",
    "Lulu village, Dubai",
    "Lulu Supermarket, Karama",
    "Lulu Hypermarket, Karama",
    "Lulu Hypermarket, Rashidiya",
    "Lulu Hypermarket, DIP",
    "Lulu Hypermarket, Rashidiya",
  ],
  Sharjah: [
    "Lulu Hypermarket, Al Nahda",
    "Lulu Hypermarket, Al Nabba",
    "Lulu Hypermarket, Al Buhaira",
    "Lulu Hypermarket, Al Butina",
    "Grand Mall, Al Musalla",
  ],
  "Abu Dhabi": ["Mazayed Mall, Abu Dhabi"],
  "Umm-Al-Quwain": ["UAQ mall"],
  Ajman: ["Ajman, Lulu Hypermarket"],
};

export default function LocationMapSection() {
  return (
    <section className="bg-[#FCF9F3] py-20 px-6 font-['Inter'] lg:px-12 lg:py-28 relative overflow-hidden">
      {/* Abstract structural curved blob silhouette from original image background */}
      <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/40 rounded-l-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl">
        <h2 className="font-['Montserrat'] text-4xl font-bold tracking-tight text-[#0F223D] mb-14">
          Find Us Across UAE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 items-start">
          {/* Main Area: Left/Center Column - Dubai */}
          <div className="space-y-4">
            <span className="inline-block bg-[#F3CE6C]/40 text-slate-800 text-sm font-bold tracking-wide px-4 py-1.5 rounded-lg">
              Dubai
            </span>
            <ol className="space-y-3 text-sm font-medium text-slate-600 pl-1">
              {locations.Dubai.map((loc, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-slate-800 font-bold">{idx + 1}.</span>
                  <span>{loc}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Column 2 - Sharjah & Umm Al Quwain */}
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="inline-block bg-[#F3CE6C]/40 text-slate-800 text-sm font-bold tracking-wide px-4 py-1.5 rounded-lg uppercase">
                Sharjah
              </span>
              <ol className="space-y-3 text-sm font-medium text-slate-600 pl-1">
                {locations.Sharjah.map((loc, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-slate-800 font-bold">{idx + 1}.</span>
                    <span>{loc}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-4">
              <span className="inline-block bg-[#F3CE6C]/40 text-slate-800 text-sm font-bold tracking-wide px-4 py-1.5 rounded-lg uppercase">
                Umm-Al-Quwain
              </span>
              <p className="text-sm font-medium text-slate-600 pl-1">
                {locations["Umm-Al-Quwain"][0]}
              </p>
            </div>
          </div>

          {/* Column 3 - Abu Dhabi & Ajman */}
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="inline-block bg-[#F3CE6C]/40 text-slate-800 text-sm font-bold tracking-wide px-4 py-1.5 rounded-lg uppercase">
                Abu Dhabi
              </span>
              <p className="text-sm font-medium text-slate-600 pl-1">{locations["Abu Dhabi"][0]}</p>
            </div>

            <div className="space-y-4">
              <span className="inline-block bg-[#F3CE6C]/40 text-slate-800 text-sm font-bold tracking-wide px-4 py-1.5 rounded-lg uppercase">
                Ajman
              </span>
              <p className="text-sm font-medium text-slate-600 pl-1">{locations.Ajman[0]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
