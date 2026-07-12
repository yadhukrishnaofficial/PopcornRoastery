import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const stories = [
  {
    kicker: "A Fan Favorite",
    title: "Roastery Mix",
    description:
      "When fans asked for sweet meets salty, we created the Roastery Mix: a perfect blend of our signature Caramel and bold Cheddar Cheese popcorn.",
    image: "/roastery-mix.png",
    reverse: false,
  },
  {
    kicker: "Limited Edition",
    title: "Dark Chocolate Sea Salt",
    description:
      "Our hand-glazed Caramel popcorn drizzled with rich dark chocolate and finished with a crack of sea salt. Indulgence, perfectly balanced.",
    image: "/chocolate-popcorn.png",
    reverse: true,
  },
  {
    kicker: "Chef's Pick",
    title: "Truffle Parmesan",
    description:
      "Fluffy butter popcorn elevated with shaved parmesan and a whisper of black truffle. A grown-up take on a classic favorite.",
    image: "/truffle-popcorn.png",
    reverse: false,
  },
];

export default function StorySection() {
  return (
    <section className="bg-[#FAF4E6] px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.35em] text-[#0D2343]/70 sm:text-[11px]">
            Signature Mixes
          </p>
          <h2 className="mx-auto mt-4 max-w-xl font-heading text-[34px] font-bold leading-[1.02] tracking-tight text-[#0D2343] sm:text-[44px] lg:text-[52px]">
            Made to be
            <span className="block">remembered.</span>
          </h2>
        </div>

        <div className="mt-10 space-y-8 sm:mt-12 sm:space-y-10 lg:mt-14">
          {stories.map((story, index) => {
            const isReversed = story.reverse;

            return (
              <motion.article
                key={story.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="overflow-hidden rounded-[30px] border border-[#E8C96D] bg-[#FBF5E7] shadow-[0_1px_0_rgba(13,35,67,0.02)] sm:rounded-[40px]"
              >
                <div
                  className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}
                >
                  <div className="relative min-h-[250px] w-full overflow-hidden bg-[#F6EEDF] sm:min-h-[300px] lg:w-1/2">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex w-full items-center px-7 py-10 sm:px-10 sm:py-12 lg:w-1/2 lg:px-14 lg:py-16">
                    <div className="max-w-[360px]">
                      <p className="font-heading text-[10px] font-semibold uppercase leading-6 tracking-[0.18em] text-[#D87B2A] sm:text-[11px]">
                        {story.kicker}
                      </p>
                      <h3 className="mt-2 font-heading text-[28px] font-bold uppercase leading-[1.08] tracking-tight text-[#0D2343] sm:text-[34px] lg:text-[38px]">
                        {story.title}
                      </h3>
                      <p className="mt-3 max-w-[300px] font-sans text-[13px] font-normal leading-6 text-[#8A7A67] sm:text-sm">
                        {story.description}
                      </p>
                      <Link
                        to="/contact"
                        className="mt-6 inline-flex items-center justify-center rounded-full bg-[#4B3324] px-6 py-2.5 font-sans text-sm font-semibold text-white transition hover:bg-[#3f2b1e]"
                      >
                        Discover
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
