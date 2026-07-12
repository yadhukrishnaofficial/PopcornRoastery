import { motion } from "framer-motion";
import { FiLinkedin, FiMail } from "react-icons/fi";

const team = [
  {
    name: "Mohammed Shameem",
    role: "CEO",
    desc: "Designs cheerful in-store moments and ensures customers leave with both a favorite treat and a lasting memory.",
    image: "/images/team-shameem.png",
  },
  {
    name: "Muhammed Hisham",
    role: "Managing Director",
    desc: "Shapes the brand story, customer journey, and visual identity that make every visit feel imaginative and premium.",
    image: "/images/team-hisham.png",
  },
  {
    name: "Mohammed Rafeeq",
    role: "Manager",
    desc: "Crafts engaging campaigns that resonate with the target audience, elevating the brand's presence across various platforms.",
    image: "/images/team-rafeeq.png",
  },
  {
    name: "Abdurahman",
    role: "Executive Member",
    desc: "Focuses on texture, flavor balance, and new combinations that keep the menu exciting while staying high quality.",
    image: "/images/team-abdurahman.png",
  },
];

export default function TeamSection() {
  return (
    <section className="bg-[#FCF9F3] py-20 px-6 font-['Inter'] lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-['Montserrat'] text-3xl sm:text-4xl font-bold tracking-tight text-slate-800">
            The heart behind the happiness.
          </h2>
          <p className="mt-4 text-sm font-normal text-gray-500 max-w-xl mx-auto">
            Meet the flavor makers, joy creators, and experience designers who make every Popcorn
            Roastery visit feel magical.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-[24px] border border-[#F0E5D1] bg-[#FEFAF4] p-6 flex flex-col justify-between shadow-[0_4px_24px_rgba(0,0,0,0.01)]"
            >
              <div className="text-center">
                <div className="h-20 w-20 mx-auto rounded-full overflow-hidden bg-gray-100 border-2 border-white shadow-sm">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#DBA84E]">
                  <span className="h-1 w-1 rounded-full bg-[#DBA84E]" /> {member.role}
                </span>

                <h3 className="mt-2 font-['Montserrat'] text-lg font-bold text-slate-800 tracking-tight">
                  {member.name}
                </h3>
                <p className="mt-3 text-xs font-normal leading-relaxed text-gray-400">
                  {member.desc}
                </p>
              </div>

              {/* Social actions */}
              <div className="flex justify-center gap-3 mt-6 pt-4 border-t border-[#F0E5D1]/50">
                <a
                  href="#"
                  className="p-2 rounded-lg bg-white border border-[#F0E5D1] text-gray-400 hover:text-slate-700 transition-colors"
                >
                  <FiLinkedin size={14} />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-lg bg-white border border-[#F0E5D1] text-gray-400 hover:text-slate-700 transition-colors"
                >
                  <FiMail size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
