const gold = "#ffda51",
  violet = "#9984ff",
  pink = "#ff83af",
  mint = "#43d59d",
  blue = "#69baff";
const tints = {
  Productivity: violet,
  Health: mint,
  Design: pink,
  Education: gold,
  Career: blue,
  "E-commerce": mint,
};
export function tintFor(category) {
  return tints[category] || blue;
}

function Subject({ category }) {
  switch (category) {
    case "Productivity":
      return (
        <>
          <path
            fill={violet}
            d="M55 36Q55 23 69 23H129Q143 23 143 37V72Q143 85 130 85H95L69 104L72 85Q55 85 55 72Z"
          />
          <path d="M72 43H119M72 56H100" />
          <path
            fill={gold}
            d="M109 65Q109 54 121 54H166Q179 54 179 67V96Q179 107 166 107H161L166 122L142 107H121Q109 107 109 95Z"
          />
          <path d="M129 75v5m26-5v5m-22 8q9 11 18 0" />
        </>
      );
    case "Health":
      return (
        <>
          <circle cx="115" cy="72" r="53" fill="white" />
          <circle cx="115" cy="72" r="43" fill={mint} />
          <path
            fill={pink}
            d="M115 51C78 28 73 83 102 101Q108 104 115 100C144 116 163 34 115 51Z"
          />
          <path fill={mint} d="M115 48Q116 22 140 25Q138 46 115 48Z" />
          <path d="M115 52L106 35M104 75l12 10 16-21" />
          <path d="M48 40v71m-9-72v20q9 12 18 0V39M180 111V39Q164 50 169 79h11" />
        </>
      );
    case "Design":
      return (
        <>
          <rect x="50" y="25" width="122" height="91" rx="12" fill="white" />
          <path d="M50 45H172M63 35h1m8 0h1m8 0h1" />
          <circle cx="90" cy="79" r="23" fill={pink} />
          <path fill={violet} d="M99 100L128 58L155 100Z" />
          <path fill={gold} d="M137 82L185 98L165 104L159 125Z" />
        </>
      );
    case "Education":
      return (
        <>
          <path fill={violet} d="M46 39H174V119H46Z" />
          <path
            fill="white"
            d="M110 43Q86 23 52 28V106Q84 99 110 116Q137 99 168 106V28Q135 23 110 43Z"
          />
          <path d="M110 43V116M65 50l31 7M65 65l31 7M65 80l23 5M123 89l32-7" />
          <path
            fill={gold}
            d="M139 30l7 14 16 1-12 12 3 16-14-8-15 8 3-16-12-12 17-1Z"
          />
        </>
      );
    case "Career":
      return (
        <>
          <rect x="65" y="22" width="88" height="103" rx="7" fill={violet} />
          <rect x="72" y="15" width="88" height="103" rx="7" fill="white" />
          <circle fill={gold} cx="97" cy="43" r="10" />
          <path fill={pink} d="M82 67Q96 39 112 67Z" />
          <path d="M121 42h26m-26 11h18M85 82h52m-52 13h39" />
          <circle cx="155" cy="93" r="24" fill={mint} />
          <path d="M143 93l9 8 15-17" />
        </>
      );
    case "E-commerce":
      return (
        <>
          <path fill={gold} d="M55 116L67 47H153L165 116Z" />
          <path d="M89 56V40C89 9 131 9 131 40V56M87 77v4m24-4v4m-20 8q8 9 15 0" />
          <path fill={pink} d="M128 55l24-4 32 33-28 26-32-33Z" />
          <circle fill="white" cx="139" cy="66" r="4" />
          <path d="M146 91l21-16m-19 2h1m12 14h1" />
        </>
      );
    default:
      return (
        <>
          <path
            fill={gold}
            d="M94 99C94 79 71 79 71 52A39 39 0 01149 52C149 79 126 79 126 99Z"
          />
          <path fill={violet} d="M93 99H127L123 119H97Z" />
          <path d="M104 98L94 60L110 70L126 60L116 98M104 124H116" />
        </>
      );
  }
}
export default function IdeaArtwork({ category }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 144"
      className="h-40 max-w-full"
      stroke="#251d40"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <ellipse
        fill="#66559a"
        opacity=".15"
        stroke="none"
        cx="110"
        cy="126"
        rx="72"
        ry="6"
      />
      <g className="dark:stroke-indigo-100" strokeWidth="1.6">
        <path
          fill={gold}
          d="M25 28Q26 42 38 43Q26 44 25 58Q23 44 12 43Q23 42 25 28Z"
        />
        <path d="M185 31l7-11m0 18 13-5M26 93l-10 6m17 0-5 11" />
        <path fill={pink} d="M196 85l4 10 8 3-8 3-4 10-3-10-9-3 9-3Z" />
      </g>
      <g transform="rotate(-6 110 72)">
        <Subject category={category} />
      </g>
    </svg>
  );
}
