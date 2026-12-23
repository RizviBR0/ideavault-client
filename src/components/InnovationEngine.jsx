import Image from "next/image";
import bulb from "@/assets/bulb.png";
import plane from "@/assets/paper_plane.png";
import star from "@/assets/star.png";
const steps = [
  [
    bulb,
    "Describe the problem",
    "Who runs into it? Share an example and explain how your idea could help.",
  ],
  [
    plane,
    "Ask for feedback",
    "Invite other builders to challenge your assumptions and suggest alternatives.",
  ],
  [
    star,
    "Refine your idea",
    "Revisit comments and likes in My Ideas, then edit your pitch as you learn.",
  ],
];
export default function InnovationEngine() {
  return (
    <section id="how" className="band">
      <div className="spread text-center">
        <h2>How IdeaVault works</h2>
        <ol className="grid md:grid-cols-3 gap-10 mt-10">
          {steps.map(([image, title, copy]) => (
            <li key={title}>
              <Image src={image} alt="" className="w-24 mx-auto mb-4" />
              <h3 className="text-xl font-extrabold mb-2">{title}</h3>
              <p className="max-w-xs mx-auto">{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
