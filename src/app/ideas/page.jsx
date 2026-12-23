"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { categories } from "@/lib/categories";
import Image from "next/image";
import { FiSearch, FiX } from "react-icons/fi";
import IdeaCard from "@/components/IdeaCard";
import paperPlane from "@/assets/paper_plane.png";
import star from "@/assets/star.png";

export default function IdeasPage() {
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    document.title = "IdeaVault - Explore Ideas";
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const fetchIdeas = async () => {
      setLoading(true);
      setFailed(false);
      try {
        const queryParams = new URLSearchParams();
        if (search) queryParams.append("search", search);
        if (category) queryParams.append("category", category);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/ideas?${queryParams.toString()}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error();
        const data = await res.json();
        setIdeas(data || []);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      fetchIdeas();
    }, 300);

    return () => {
      controller.abort();
      clearTimeout(debounceTimer);
    };
  }, [search, category, retry]);

  const resetFilters = () => {
    setSearch("");
    setCategory("");
  };

  return (
    <main className="vault min-h-screen">
      <div className="band pt-36 pb-20 text-center px-4">
        <div className="relative mx-auto max-w-2xl">
          <Image
            src={paperPlane}
            alt=""
            className="absolute -left-24 w-24 hidden lg:block"
          />
          <Image
            src={star}
            alt=""
            className="absolute -right-16 w-16 hidden lg:block"
          />
          <h1 className="text-4xl md:text-6xl">Explore ideas</h1>
          <p className="mt-4 md:text-lg">
            Browse community posts or share an idea of your own.
          </p>
          <Link className="ink-button mt-5" href="/add-idea">
            Share an idea →
          </Link>
        </div>
      </div>
      <div className="spread results">
        <div className="paper flex flex-col sm:flex-row p-3 gap-3 mb-10">
          <div className="flex items-center gap-3 flex-1 px-3 min-w-0">
            <FiSearch size={22} />
            <input
              className="min-w-0 grow py-3"
              aria-label="Search ideas by title"
              placeholder="Search ideas by title…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button aria-label="Clear search" onClick={() => setSearch("")}>
                <FiX />
              </button>
            )}
          </div>
          <select
            className="bg-(--bg-primary) p-3 rounded-xl font-bold cursor-pointer"
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {(search || category) && (
            <button
              className="px-4 font-bold underline cursor-pointer"
              onClick={resetFilters}
            >
              Reset
            </button>
          )}
        </div>
        {loading ? (
          <div role="status" aria-label="Loading ideas" className="idea-grid">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="h-80 bg-slate-400/20 rounded-3xl motion-safe:animate-pulse"
              />
            ))}
          </div>
        ) : failed || !ideas.length ? (
          <div role="status" className="text-center py-16">
            <h2>
              {failed
                ? "Couldn’t load ideas"
                : search || category
                  ? "No matching ideas"
                  : "No ideas yet"}
            </h2>
            {failed ? (
              <button
                className="ink-button mt-6"
                onClick={() => setRetry(retry + 1)}
              >
                Try again
              </button>
            ) : search || category ? (
              <button className="ink-button mt-6" onClick={resetFilters}>
                Clear filters
              </button>
            ) : (
              <p className="mt-4">Check back for new posts.</p>
            )}
          </div>
        ) : (
          <>
            <p aria-live="polite" className="font-bold mb-5">
              {ideas.length} {ideas.length === 1 ? "idea" : "ideas"}
            </p>
            <div className="idea-grid">
              {ideas.map((idea) => (
                <IdeaCard key={idea._id} idea={idea} />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
