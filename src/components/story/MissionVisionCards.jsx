export default function MissionVisionCards() {
  return (
    <section className="bg-[#FCF9F3] py-6 px-6 font-['Inter'] lg:px-12">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mission Card */}
        <div className="rounded-[28px] border border-[#F0E5D1] bg-[#FEFAF4] p-10 lg:p-12">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#DBA84E]">
            Mission
          </span>
          <h3 className="mt-3 font-['Montserrat'] text-2xl font-bold tracking-tight text-slate-800">
            Delight, in every detail.
          </h3>
          <p className="mt-3 text-sm font-normal leading-relaxed text-gray-500">
            Deliver delightful experiences with unique flavors, careful craft and memorable moments
            every single visit.
          </p>
        </div>

        {/* Vision Card */}
        <div className="rounded-[28px] bg-[#DBA84E] p-10 lg:p-12 text-white">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">
            Vision
          </span>
          <h3 className="mt-3 font-['Montserrat'] text-2xl font-bold tracking-tight text-white">
            The destination for joy.
          </h3>
          <p className="mt-3 text-sm font-normal leading-relaxed text-white/80">
            Become the ultimate destination for popcorn and ice cream by 2025 and the first name
            people think of when they think of celebration.
          </p>
        </div>
      </div>
    </section>
  );
}
