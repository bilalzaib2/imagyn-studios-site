import { LandmarkFrame } from "@/components/contact/LandmarkFrame";

const plane = "var(--color-bg-card)";
const accent = "var(--color-numeral)";

/** Palm silhouette rooted at (x, 326), leaning by `lean`. */
function Palm({ x, lean, height }: { x: number; lean: number; height: number }) {
  const topX = x + lean;
  const topY = 326 - height;
  return (
    <g>
      <path d={`M${x} 326 Q${x + lean * 0.2} ${326 - height * 0.5} ${topX} ${topY}`} />
      <path d={`M${topX} ${topY} q-14 -6 -28 6`} />
      <path d={`M${topX} ${topY} q-12 -14 -24 -12`} />
      <path d={`M${topX} ${topY} q2 -16 -4 -24`} />
      <path d={`M${topX} ${topY} q14 -14 24 -10`} />
      <path d={`M${topX} ${topY} q16 -4 26 8`} />
    </g>
  );
}

/**
 * The California Tower, Balboa Park, San Diego: a slender Spanish Colonial
 * Revival tower over the arcaded museum wing, with a balconied belfry, a
 * tiled dome and a lantern, framed by palms.
 */
export function CaliforniaTower() {
  return (
    <LandmarkFrame label="Illustration of the California Tower in Balboa Park, San Diego">
      <Palm x={42} lean={6} height={112} />
      <Palm x={286} lean={-8} height={96} />

      {/* Museum wing with arcade */}
      <path d="M62 326V266h196v60" fill={plane} />
      <path d="M58 266h204v-7H58z" fill={plane} />
      {[86, 118, 150, 182, 214].map((x) => (
        <path key={x} d={`M${x} 326v-30a10 10 0 0 1 20 0v30`} />
      ))}

      {/* Tower shaft */}
      <path d="M140 259V128h40v131" fill={plane} />
      <path d="M154 236v-34a6 6 0 0 1 12 0v34" />
      <path d="M148 180v-22a4 4 0 0 1 8 0v22M164 180v-22a4 4 0 0 1 8 0v22" />
      <path d="M138 196h44" opacity={0.5} />
      <path d="M134 128h52v-6h-52z" fill={plane} />

      {/* Belfry with arched openings */}
      <path d="M144 122V84h32v38" fill={plane} />
      <path d="M150 116v-20a4 4 0 0 1 8 0v20M162 116v-20a4 4 0 0 1 8 0v20" />
      <path d="M138 84h44v-5h-44z" fill={plane} />

      {/* Tiled dome */}
      <path d="M144 79c0-18 7-30 16-34 9 4 16 16 16 34" fill={plane} />
      <path d="M146 70h28M148 61h24M152 53h16" stroke={accent} />

      {/* Lantern and finial */}
      <path d="M155 45V35h10v10" fill={plane} />
      <path d="M160 35V22" />
      <circle cx={160} cy={19} r={2.5} fill={accent} stroke={accent} />
    </LandmarkFrame>
  );
}
