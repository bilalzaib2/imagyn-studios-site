import { LandmarkFrame } from "@/components/contact/LandmarkFrame";

const plane = "var(--color-bg-card)";
const accent = "var(--color-numeral)";

/**
 * Faisalabad's Clock Tower (Ghanta Ghar): a square brick tower on a stepped
 * plinth at the meeting point of the city's bazaars, with a clock face below
 * an open pavilion, corner kiosks and a pointed dome.
 */
export function ClockTower() {
  const courses = Array.from({ length: 9 }, (_, i) => 214 + i * 10);
  return (
    <LandmarkFrame label="Illustration of the Clock Tower (Ghanta Ghar) in Faisalabad">
      {/* Bazaar roads meeting at the plinth */}
      <path d="M96 326 40 332M224 326l56 6" opacity={0.35} />

      {/* Stepped plinth */}
      <path d="M92 326v-14h136v14" fill={plane} />
      <path d="M104 312v-12h112v12" fill={plane} />

      {/* Lower shaft: brick courses and an arched doorway */}
      <path d="M124 300V204h72v96" fill={plane} />
      {courses.map((y) => (
        <path key={y} d={`M124 ${y}h72`} opacity={0.22} />
      ))}
      <path d="M148 300v-34a12 12 0 0 1 24 0v34" fill={plane} />
      <path d="M118 204h84v-8h-84z" fill={plane} />

      {/* Upper shaft with tall niches */}
      <path d="M130 196V122h60v74" fill={plane} />
      <path d="M143 186v-44a5 5 0 0 1 10 0v44M167 186v-44a5 5 0 0 1 10 0v44" />

      {/* Clock stage */}
      <path d="M124 122V90h72v32" fill={plane} />
      <circle cx={160} cy={106} r={12} stroke={accent} />
      <path d="M160 106v-7M160 106l5 3" stroke={accent} />
      <path d="M118 90h84v-6h-84z" fill={plane} />

      {/* Corner kiosks */}
      <path d="M120 84V70h10v14M190 84V70h10v14" fill={plane} />
      <path d="M118 70c0-6 4-10 7-10s7 4 7 10M188 70c0-6 4-10 7-10s7 4 7 10" />

      {/* Open pavilion */}
      <path d="M136 84V60h48v24" fill={plane} />
      <path d="M142 84v-14a4 4 0 0 1 8 0v14M156 84v-14a4 4 0 0 1 8 0v14M170 84v-14a4 4 0 0 1 8 0v14" />
      <path d="M132 60h56v-5h-56z" fill={plane} />

      {/* Pointed dome and finial */}
      <path d="M138 55c0-14 10-22 22-30 12 8 22 16 22 30" fill={plane} />
      <path d="M144 47h32" stroke={accent} />
      <path d="M160 25V12" />
      <circle cx={160} cy={9} r={2.5} fill={accent} stroke={accent} />
    </LandmarkFrame>
  );
}
