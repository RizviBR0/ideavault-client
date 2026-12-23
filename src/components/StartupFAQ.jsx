import Image from "next/image";
import plane from "@/assets/paper_plane.png";
const faqs = [
  {
    question: "What is IdeaVault?",
    answer:
      "IdeaVault is a platform where aspiring entrepreneurs and innovators can share, discover, and collaborate on startup ideas. It provides a structured space to post concepts, receive community feedback, and refine your vision before building.",
  },
  {
    question: "Is IdeaVault free to use?",
    answer:
      "Yes! IdeaVault is completely free for all users. You can create an account, post unlimited ideas, browse the community feed, leave comments, and interact with other founders at no cost.",
  },
  {
    question: "How do I submit a startup idea?",
    answer:
      "After logging in, navigate to the 'Add Idea' page from the navbar. Fill in the form with your idea title, category, budget, target audience, problem statement, solution, and optional image. Hit submit and your idea goes live!",
  },
  {
    question: "Can I edit or delete my ideas after posting?",
    answer:
      "Absolutely. Visit the 'My Ideas' page to see all your submitted ideas. From there you can edit any idea details or delete ideas you no longer want to share with the community.",
  },
  {
    question: "How does the trending section work?",
    answer:
      "The trending section on the home page showcases the top 6 ideas based on community engagement and likes. The more interaction your idea receives, the higher it ranks in the trending feed.",
  },
  {
    question: "Is my idea safe on IdeaVault?",
    answer:
      "We take idea safety seriously. All users must be authenticated to interact with the platform. While ideas are shared publicly for feedback, IdeaVault timestamps all submissions providing a record of when your idea was first published.",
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
            <details
              name="faq"
              key={f.question}
              className="group py-4"
            >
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
