"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiChevronDown, FiSend } from "react-icons/fi";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { categories } from "@/lib/categories";
import plane from "@/assets/paper_plane.png";

export default function Composer() {
  const { data: session } = authClient.useSession();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const user = session?.user;
    if (!user) return setError("Please log in to share your idea.");
    const form = event.currentTarget;
    const fields = Object.fromEntries(
      [...new FormData(form)].map(([key, value]) => [key, value.trim()]),
    );
    for (const key of ["title", "problemStatement"]) {
      if (!fields[key]) {
        form.elements.namedItem(key).focus();
        return setError("Add a title and a description before sharing.");
      }
    }
    setPending(true);
    setError("");
    try {
      const { data } = await authClient.token();
      if (!data?.token) throw new Error();
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/ideas`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({
            ...fields,
            userId: user.id,
            userName: user.name,
            userEmail: user.email,
            userImage: user.image || "",
            createdAt: new Date().toISOString(),
            likes: 0,
            status: "pending",
          }),
        },
      );
      if (!response.ok) throw new Error();
      const { insertedId } = await response.json();
      if (!insertedId) throw new Error();
      toast.success("Idea shared");
      router.replace("/ideas/" + insertedId);
    } catch {
      setError(
        "Couldn’t share your idea. Your text is still here. Please try again.",
      );
      setPending(false);
    }
  }
  return (
    <main className="vault writing">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-3 mb-6 justify-between">
          <div>
            <h1 className="text-4xl sm:text-5xl">Share an idea</h1>
            <p className="mt-3">
              A few sentences are enough to start a conversation.
            </p>
          </div>
          <Image src={plane} alt="" className="w-20 sm:w-28" />
        </div>
        <form
          className="paper composer grid gap-5 p-5 sm:p-8"
          onSubmit={submit}
        >
          <label>
            Title
            <input
              name="title"
              required
              placeholder="A neighborhood tool library"
            />
          </label>
          <label>
            Describe your idea
            <textarea
              name="problemStatement"
              required
              rows={5}
              placeholder="What would you like to build or change? Who would it help?"
            />
          </label>
          <details
            onInvalidCapture={(e) => {
              e.currentTarget.open = true;
            }}
          >
            <summary className="flex items-center gap-2 cursor-pointer font-bold">
              More details{" "}
              <span className="text-sm font-medium">(optional)</span>
              <FiChevronDown className="ml-auto" />
            </summary>
            <div className="grid sm:grid-cols-2 gap-4 mt-5">
              <label>
                Category
                <select name="category" defaultValue="Other">
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                Tags
                <input name="tags" placeholder="tools, sharing" />
              </label>
              <label>
                Who it’s for
                <input name="targetAudience" placeholder="Neighbors" />
              </label>
              <label>
                Budget (USD)
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  name="budget"
                  placeholder="250"
                />
              </label>
              <label className="sm:col-span-2">
                How it could work
                <textarea
                  name="solution"
                  rows={3}
                  placeholder="Describe the steps you have in mind."
                />
              </label>
              <label className="sm:col-span-2">
                Cover image URL
                <input
                  type="url"
                  pattern="https://.+"
                  title="Use an HTTPS image URL"
                  name="imageUrl"
                  placeholder="https://…"
                />
              </label>
            </div>
          </details>
          {error && <p role="alert">{error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm min-w-0 wrap-anywhere">
              Public post
              {session?.user && (
                <>
                  {" "}
                  by <strong>{session.user.name}</strong>
                </>
              )}
            </p>
            <button
              disabled={pending || !session?.user}
              className="ink-button justify-center max-sm:w-full disabled:opacity-60"
              type="submit"
            >
              <FiSend />
              {pending ? "Sharing…" : "Share idea"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
