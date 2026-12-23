import IdeaCard from "./IdeaCard";
import Link from "next/link";
import Image from "next/image";
import bulb from "@/assets/bulb.png";
import { FiArrowRight } from "react-icons/fi";
const TrendingIdeas = async () => {
  let ideas = [];

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/ideas/trending`,
      {
        cache: "no-store",
      },
    );
    if (res.ok) ideas = await res.json();
  } catch {
    ideas = [];
  }

  if (ideas.length === 0) return null;

  return (
    <section className="spread">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-9">
        <h2 className="flex items-center gap-2">
          <Image src={bulb} alt="" className="w-12" />
          Trending ideas
        </h2>
        <Link className="ink-button" href="/ideas">
          View all ideas <FiArrowRight />
        </Link>
      </div>
      <div className="idea-grid">
        {ideas.map((idea) => (
          <IdeaCard illustrated key={idea._id} idea={idea} />
        ))}
      </div>
    </section>
  );
};
export default TrendingIdeas;
