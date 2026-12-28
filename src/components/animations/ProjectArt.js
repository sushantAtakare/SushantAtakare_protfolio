import DrawSvg from "@/components/animations/DrawSvg";

const LABEL = "fill-ink-muted stroke-none font-sans text-[15px] font-semibold";

/** One idea branching into the four documents the platform produces. */
function IdeaArt() {
  const outputs = ["Specification", "Database schema", "API design", "Roadmap"];
  return (
    <>
      {outputs.map((label, index) => {
        const y = 62 + index * 92;
        return (
          <g key={label}>
            <path d={`M132 200C230 200 210 ${y} 306 ${y}`} />
            <rect x="306" y={y - 31} width="196" height="62" rx="10" className="fill-glass" />
            <circle data-static cx="306" cy={y} r="4" className="fill-ink stroke-none" />
            <text data-static x="330" y={y + 5} className={LABEL}>
              {label}
            </text>
          </g>
        );
      })}
      <circle cx="96" cy="200" r="52" />
      <circle data-static cx="96" cy="200" r="36" className="art-accent stroke-none" />
    </>
  );
}

/** A client list beside one client's progress curve. */
function FitnessArt() {
  return (
    <>
      <rect x="50" y="46" width="460" height="308" rx="16" className="fill-glass" />
      <path d="M206 46V354" />
      {[0, 1, 2, 3].map((row) => {
        const y = 100 + row * 66;
        return (
          <g key={row}>
            {row === 1 && (
              <rect data-static x="64" y={y - 27} width="128" height="54" rx="9" className="art-accent stroke-none" />
            )}
            <g className={row === 1 ? "stroke-canvas" : undefined}>
              <circle cx="91" cy={y} r="13" />
              <path d={`M118 ${y - 6}H174M118 ${y + 7}H152`} />
            </g>
          </g>
        );
      })}
      <path d="M236 88H330M236 104H292" />
      <path data-static d="M236 160H482M236 214H482M236 268H482" className="stroke-line" />
      <path
        d="M236 296C274 292 284 250 318 254S366 206 400 202S446 158 482 146"
        className="stroke-accent"
        strokeWidth="2.5"
      />
      <circle data-static cx="482" cy="146" r="6" className="art-accent stroke-none" />
      <path d="M236 324H482" />
    </>
  );
}

/** A petri dish split into sectors, with one sector being counted. */
function ColonyArt() {
  const counted = [
    [297, 84, 6],
    [318, 128, 9],
    [338, 92, 7],
    [302, 158, 5],
    [354, 110, 5],
  ];
  const remaining = [
    [246, 98, 8], [214, 126, 5], [184, 116, 6], [238, 152, 6],
    [174, 170, 9], [212, 182, 5], [150, 192, 5], [168, 238, 7],
    [218, 226, 9], [196, 282, 6], [240, 262, 5], [252, 316, 8],
    [300, 250, 6], [306, 308, 6], [338, 284, 9], [330, 226, 5],
    [372, 250, 6], [404, 220, 7], [366, 178, 8], [398, 160, 5],
  ];
  return (
    <>
      <circle cx="280" cy="200" r="164" className="fill-glass" />
      <circle cx="280" cy="200" r="148" />
      <path
        data-static
        d="M280 200V52A148 148 0 0 1 384.65 95.35Z"
        className="fill-accent/15 stroke-none"
      />
      <path d="M280 52V348M132 200H428M175.35 95.35L384.65 304.65M384.65 95.35L175.35 304.65" />
      <path d="M280 52A148 148 0 0 1 384.65 95.35" className="stroke-accent" strokeWidth="3" />
      {remaining.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
      ))}
      <g data-static className="art-accent stroke-none">
        {counted.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
    </>
  );
}

/** "Setu" means bridge: a suspension bridge whose reflection is a waveform. */
function SetuArt() {
  const hangers = Array.from({ length: 17 }, (_, index) => {
    const x = 160 + index * 15;
    const offset = (x - 280) / 120;
    // Height of the main cable, a parabola between the towers, at this x.
    return { x, top: 206 - 126 * offset * offset };
  });
  const wave = [
    10, 18, 12, 28, 44, 30, 56, 38, 72, 92, 64, 40, 78, 104, 84, 104, 78, 40,
    64, 92, 72, 38, 56, 30, 44, 28, 12, 18, 10,
  ];
  return (
    <>
      <path d="M40 226H520" strokeWidth="2.5" />
      <path d="M160 64V250M400 64V250" strokeWidth="3" />
      <path d="M40 226C90 200 130 130 160 80Q280 332 400 80C430 130 470 200 520 226" />
      {hangers.map(({ x, top }) => (
        <path key={x} d={`M${x} ${top}V226`} />
      ))}
      <g className="art-accent-stroke" strokeWidth="5">
        {wave.map((height, index) => (
          <path key={index} d={`M${56 + index * 16} 262V${262 + Math.round(height * 0.95)}`} />
        ))}
      </g>
    </>
  );
}

const ART = { idea: IdeaArt, fitness: FitnessArt, colony: ColonyArt, setu: SetuArt };

/** Decorative line illustration for a project, drawn as it scrolls into view. */
export default function ProjectArt({ name, className }) {
  const Art = ART[name];
  return (
    <DrawSvg
      viewBox="0 0 560 400"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      stagger={0.03}
      aria-hidden="true"
      className={`stroke-ink/45 ${className}`}
    >
      <Art />
    </DrawSvg>
  );
}
