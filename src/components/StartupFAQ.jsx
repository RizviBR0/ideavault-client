import Image from "next/image";
import plane from "@/assets/paper_plane.png";
const faqs = [
  {
    question: "What is IdeaVault?",
    answer:
      "IdeaVault is a place to share ideas at any stage, ask questions, and help others improve their ideas.",
  },
  {
    question: "Is IdeaVault free to use?",
    answer:
      "Yes! IdeaVault is completely free for all users. You can create an account, post unlimited ideas, browse the community feed, leave comments, and interact with other founders at no cost.",
  },
  {
    question: "How do I share an idea?",
    answer:
      "Choose ‘Share an idea’ and log in. Give your idea a title, describe it in a few sentences, then choose ‘Share idea’. You can add a cover, category, or other details now or later.",
  },
  {
    question: "Can I edit or delete my ideas after posting?",
    answer:
      "Absolutely. Visit the 'My Ideas' page to see all your submitted ideas. From there you can edit any idea details or delete ideas you no longer want to share with the community.",
  },
  {
    question: "How does the trending section work?",
    answer: "Trending ideas shows the six posts with the most likes.",
  },
  {
    question: "Is my idea safe on IdeaVault?",
    answer:
      "Anyone can browse the ideas feed. Share only what you’re comfortable making public. You can edit or delete your posts in My Ideas.",
  },
];

export default function StartupFAQ() {
  return (
    <section id="faq" className="band">
      <div className="spread grid md:grid-cols-[2fr_3fr] gap-10">
        <div>
          <h2>Common questions</h2>
          <Image src={plane} alt="" className="hidden md:block w-40 mt-8" />
        </div>
        <div>
          {faqs.map((f) => (
            <details name="faq" key={f.question} className="group py-4">
              <summary className="flex items-center justify-between gap-4 cursor-pointer font-bold text-lg">
                {f.question}
                <span aria-hidden className="group-open:rotate-45 text-2xl">
                  +
                </span>
              </summary>
              <p className="pt-3">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
