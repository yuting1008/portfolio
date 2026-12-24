import { Check, RotateCcw, ScanFace, type LucideIcon } from "lucide-react";

type Outcome = {
  title: string;
  lines: string[];
  Icon: LucideIcon;
  success?: boolean;
};

const outcomes: Outcome[] = [
  {
    title: "See what to fix",
    lines: ["Your hands or face", "are out of view"],
    Icon: ScanFace,
  },
  {
    title: "Try again",
    lines: ["It isn't a clear", "match yet"],
    Icon: RotateCcw,
  },
  {
    title: "Correct! You earn XP",
    lines: ["It clearly matches", "the right sign"],
    Icon: Check,
    success: true,
  },
];

const description =
  "Flow chart. You sign the word to your webcam, MediaPipe tracks you, and the backend checks your sign. There are three outcomes. If your hands or face are out of view, you see what to fix. If it isn't a clear match yet, you try again. If it clearly matches the right sign, it is correct and you earn XP.";

function Step({
  x,
  y,
  width,
  height,
  lines,
  check = false,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  lines: [string, string];
  check?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={check ? height / 2 : 10}
        strokeWidth={1.25}
        className={
          check ? "fill-paper stroke-accent" : "fill-paper stroke-hairline"
        }
      />
      <text
        y={y + height / 2 - 4.5}
        textAnchor="middle"
        className="fill-ink text-[14px]"
      >
        <tspan x={x + width / 2}>{lines[0]}</tspan>
        <tspan x={x + width / 2} dy={19}>
          {lines[1]}
        </tspan>
      </text>
    </g>
  );
}

function OutcomeCard({
  x,
  y,
  width,
  outcome: { title, lines, Icon, success },
}: {
  x: number;
  y: number;
  width: number;
  outcome: Outcome;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={84}
        rx={14}
        className={success ? "fill-accent" : "fill-ink/4"}
      />
      <Icon
        x={x + 17}
        y={y + 30}
        width={24}
        height={24}
        strokeWidth={1.6}
        className={success ? "text-paper" : "text-ink"}
      />
      <text
        x={x + 57}
        y={y + 27}
        className={`text-[15px] font-medium ${success ? "fill-paper" : "fill-ink"}`}
      >
        {title}
      </text>
      <text
        y={y + 48}
        className={`text-[13px] ${success ? "fill-paper/85" : "fill-muted"}`}
      >
        {lines.map((line, index) => (
          <tspan key={line} x={x + 57} dy={index * 18}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function Arrow({
  id,
  d,
  accent = false,
}: {
  id: string;
  d: string;
  accent?: boolean;
}) {
  return (
    <>
      <marker
        id={id}
        viewBox="0 0 8 8"
        refX={7}
        refY={4}
        markerWidth={8}
        markerHeight={8}
        markerUnits="userSpaceOnUse"
        orient="auto"
      >
        <path
          d="M0 0.5 7.5 4 0 7.5z"
          className={accent ? "fill-accent" : "fill-muted"}
        />
      </marker>
      <path
        d={d}
        fill="none"
        strokeWidth={1.25}
        markerEnd={`url(#${id})`}
        className={accent ? "stroke-accent" : "stroke-muted"}
      />
    </>
  );
}

function WideChart() {
  return (
    <svg
      viewBox="0 0 749 286"
      role="img"
      aria-label={description}
      className="hidden w-full @min-[600px]:block"
    >
      <Arrow id="flow-wide-track" d="M141 143H168" />
      <Arrow id="flow-wide-check" d="M295 143H322" />
      <Arrow id="flow-wide-fix" d="M469 143C503 143 491 42 523 42" />
      <Arrow id="flow-wide-retry" d="M469 143H523" />
      <Arrow
        id="flow-wide-correct"
        d="M469 143C503 143 491 244 523 244"
        accent
      />

      <Step
        x={1}
        y={111}
        width={140}
        height={64}
        lines={["Sign the word", "to your webcam"]}
      />
      <Step
        x={169}
        y={111}
        width={126}
        height={64}
        lines={["MediaPipe", "tracks you"]}
      />
      <Step
        x={323}
        y={111}
        width={146}
        height={64}
        lines={["Backend checks", "your sign"]}
        check
      />
      {outcomes.map((outcome, index) => (
        <OutcomeCard
          key={outcome.title}
          x={524}
          y={index * 101}
          width={224}
          outcome={outcome}
        />
      ))}
    </svg>
  );
}

function TallChart() {
  const step = { x: 60, width: 215, height: 58 };

  return (
    <svg
      viewBox="10 0 326 562"
      role="img"
      aria-label={description}
      className="mx-auto w-full max-w-[400px] @min-[600px]:hidden"
    >
      <Arrow id="flow-tall-track" d="M167.5 59V90" />
      <Arrow id="flow-tall-check" d="M167.5 149V180" />
      <Arrow
        id="flow-tall-correct"
        d="M167.5 239V250Q167.5 260 157.5 260H22Q12 260 12 270V510Q12 520 22 520H39"
        accent
      />
      <Arrow
        id="flow-tall-retry"
        d="M167.5 239V250Q167.5 260 157.5 260H22Q12 260 12 270V413Q12 423 22 423H39"
      />
      <Arrow id="flow-tall-fix" d="M12 316Q12 326 22 326H39" />

      <Step {...step} y={1} lines={["Sign the word", "to your webcam"]} />
      <Step {...step} y={91} lines={["MediaPipe", "tracks you"]} />
      <Step {...step} y={181} lines={["Backend checks", "your sign"]} check />
      {outcomes.map((outcome, index) => (
        <OutcomeCard
          key={outcome.title}
          x={40}
          y={284 + index * 97}
          width={295}
          outcome={outcome}
        />
      ))}
    </svg>
  );
}

export default function CosignFlow() {
  return (
    <figure className="mt-6! mb-9 rounded-2xl border border-hairline p-4 sm:p-7">
      <div className="@container">
        <WideChart />
        <TallChart />
      </div>
    </figure>
  );
}
