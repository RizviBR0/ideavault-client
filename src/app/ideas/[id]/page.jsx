import { cache } from "react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";
import IdeaDetails from "@/components/IdeaDetails";

const getIdea = cache(async (id) => {
  if (!/^[a-f0-9]{24}$/i.test(id)) return null;
  const { token } = await auth.api.getToken({ headers: await headers() });
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/ideas/${id}`, {
    headers: { authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Unable to load idea");
  return res.json();
});
export async function generateMetadata({ params }) {
  const { id } = await params;
  const idea = await getIdea(id).catch(() => null);
  return { title: idea?.title || "Idea details | IdeaVault" };
}
export default async function Page({ params }) {
  const { id } = await params;
  const idea = await getIdea(id).catch(() => undefined);
  if (!idea)
    return (
      <main className="vault writing text-center">
        <h1 className="text-3xl mb-6">
          {idea === null ? "Idea not found" : "Couldn’t load this idea"}
        </h1>
        <Link href="/ideas" className="ink-button">
          Back to ideas
        </Link>
      </main>
    );
  return <IdeaDetails idea={idea} />;
}
