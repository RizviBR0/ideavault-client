"use client";
import Image from "next/image";
import { useState } from "react";
import IdeaArtwork, { tintFor } from "./IdeaArtwork";

function RemoteImage({ src, alt, fit }) {
  const [loaded, setLoaded] = useState(false);
  if (!/^https:\/\/[^/]/i.test(src || "") || !URL.canParse(src)) return null;
  return (
    <Image
      unoptimized
      fill
      referrerPolicy="no-referrer"
      src={src}
      alt={alt}
      onLoad={(e) => setLoaded(e.currentTarget.naturalWidth > 0)}
      onError={() => setLoaded(false)}
      className={loaded ? fit : "invisible"}
    />
  );
}
export function Avatar({ src, name }) {
  return (
    <span
      aria-hidden="true"
      className="relative grid place-items-center overflow-hidden size-10 shrink-0 rounded-full bg-violet-100 text-indigo-900 font-bold"
    >
      {name?.[0] || "?"}
      <RemoteImage
        key={src}
        src={src}
        alt=""
        fit="object-cover bg-violet-100"
      />
    </span>
  );
}
export default function IdeaMedia({ src, title, category, detail = false }) {
  return (
    <div
      className="cover relative grid place-items-center h-full w-full overflow-hidden rounded-2xl"
      style={{ "--tint": tintFor(category) }}
    >
      <IdeaArtwork category={category} />
      <RemoteImage
        key={src}
        src={src}
        alt={title}
        fit={
          detail
            ? "object-contain bg-(--bg-card)"
            : "object-cover bg-(--bg-card)"
        }
      />
    </div>
  );
}
