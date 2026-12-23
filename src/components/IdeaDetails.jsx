import Link from "next/link";
import { FiArrowLeft, FiHeart, FiMessageCircle } from "react-icons/fi";
import IdeaMedia, { Avatar } from "./IdeaMedia";
import CommentSection from "./CommentSection";

export default function IdeaDetails({ idea }) {
  const {
    title,
    category,
    budget,
    targetAudience,
    tags,
    problemStatement,
    solution,
    imageUrl,
    userName,
    userImage,
    createdAt,
    likes,
  } = idea;
  const topics = Array.isArray(tags)
    ? tags
    : String(tags || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
  const date = new Date(createdAt);
  return (
    <main className="vault writing">
      <div className="mx-auto max-w-4xl wrap-anywhere">
        <div className="flex items-center justify-between gap-3 mb-6 font-bold text-sm">
          <Link
            href="/ideas"
            className="flex items-center gap-2 hover:underline"
          >
            <FiArrowLeft />
            All ideas
          </Link>
          <Link href="/add-idea" className="hover:underline">
            + Share an idea
          </Link>
        </div>
        <article className="paper p-5 sm:p-9">
          <header className="grid items-center md:grid-cols-[1fr_40%] gap-6">
            <div>
              <span className="font-bold text-indigo-700 dark:text-indigo-300">
                {category || "Other"}
              </span>
              <h1 className="text-3xl sm:text-[2.6rem] my-4">{title}</h1>
              <div className="flex items-center gap-3">
                <Avatar src={userImage} name={userName} />
                <div>
                  <strong>{userName || "Community member"}</strong>
                  {!isNaN(date) && (
                    <p className="text-sm">
                      {date.toLocaleDateString("en-US", { dateStyle: "long" })}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div className="h-48 sm:h-56">
              <IdeaMedia
                src={imageUrl}
                title={title}
                category={category}
                detail
              />
            </div>
          </header>
          <div className="mt-8 space-y-6 max-w-[70ch]">
            {problemStatement && (
              <div>
                {solution && (
                  <h3 className="font-extrabold text-xl mb-2">The idea</h3>
                )}
                <p className="whitespace-pre-wrap">{problemStatement}</p>
              </div>
            )}
            {solution && (
              <div>
                <h3 className="font-extrabold text-xl mb-2">How it works</h3>
                <p className="whitespace-pre-wrap">{solution}</p>
              </div>
            )}
            {targetAudience && (
              <p>
                <strong>For </strong>
                {targetAudience}
              </p>
            )}
            {budget != null && budget !== "" && (
              <p>
                Estimated budget{" "}
                <strong>${Number(budget).toLocaleString("en-US")}</strong>
              </p>
            )}
            {topics.length > 0 && (
              <div className="flex flex-wrap gap-3 text-sm text-indigo-700 dark:text-indigo-300">
                {topics.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>
            )}
          </div>
          <div className="mt-8 flex gap-6 text-sm font-bold">
            <span className="flex gap-2 items-center">
              <FiHeart className="text-pink-500" />
              {likes || 0} likes
            </span>
            <a
              href="#discussion"
              className="flex items-center gap-2 hover:underline"
            >
              <FiMessageCircle />
              Comment
            </a>
          </div>
        </article>
        <section id="discussion" className="mt-6 scroll-mt-24">
          <CommentSection ideaId={idea._id} />
        </section>
      </div>
    </main>
  );
}
