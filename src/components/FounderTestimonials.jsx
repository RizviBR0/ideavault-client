import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Arjun Mehta",
    role: "Founder, NexaAI",
    avatar: "A",
    rating: 5,
    quote:
      "IdeaVault gave me the confidence to share my AI startup concept. Within a week, I received feedback that completely reshaped my approach.",
  },
  {
    name: "Sarah Chen",
    role: "Co-founder, EduSpark",
    avatar: "S",
    rating: 5,
    quote:
      "The community here is incredible. I posted a rough idea and got actionable suggestions from people who actually understand the edtech space.",
  },
  {
    name: "David Okonkwo",
    role: "CEO, PayBridge",
    avatar: "D",
    rating: 4,
    quote:
      "I validated three fintech concepts on IdeaVault before committing to one. It saved me months of building the wrong product.",
  },
  {
    name: "Lina Rossi",
    role: "Founder, GreenLoop",
    avatar: "L",
    rating: 5,
    quote:
      "As a solo founder, IdeaVault became my sounding board. The feedback loop here is faster than any accelerator I have been part of.",
  },
  {
    name: "Takeshi Yamada",
    role: "CTO, CloudNest",
    avatar: "T",
    rating: 5,
    quote:
      "The platform is beautifully simple. Post an idea, get real opinions, iterate. No noise, just value from real founders.",
  },
  {
    name: "Fatima Al-Rashid",
    role: "Founder, HealthPulse",
    avatar: "F",
    rating: 4,
    quote:
      "IdeaVault helped me discover that my healthtech idea already had a passionate audience. I launched with 200 waitlist signups from here.",
  },
];

export default function FounderTestimonials() {
  return (
    <section className="spread">
      <h2 className="mb-10 text-center">From the founders</h2>
      <div className="idea-grid">
        {testimonials.map((t) => (
          <figure className="paper quote flex flex-col p-6" key={t.name}>
            <div
              aria-label={t.rating + " out of 5 stars"}
              className="flex gap-1 mb-4"
            >
              {Array.from({ length: t.rating }, (_, i) => (
                <FaStar
                  key={i}
                  className="fill-yellow-400 stroke-black stroke-[24]"
                />
              ))}
            </div>
            <blockquote className="leading-7 mb-6">“{t.quote}”</blockquote>
            <figcaption className="mt-auto flex gap-3 items-center">
              <span className="rounded-full size-11 grid place-items-center bg-white text-[#201e39] font-black">
                {t.avatar}
              </span>
              <div>
                <strong>{t.name}</strong>
                <div className="text-sm">{t.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
