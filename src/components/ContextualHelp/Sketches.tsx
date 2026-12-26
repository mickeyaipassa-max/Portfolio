import { SKETCH_HEADING, SketchLine, SketchPage } from "@/components/CaseKit/Sketch";

/* Three small drawings of a page: full, empty, and with help in place. */

const EDGE = "#8f8bb5";
const TEXT_LINES = [160, 150, 158, 132, 160, 146, 156, 90];

function Choices({ y, height }: { y: number; height: number }) {
  return [80, 136, 192].map((x) => (
    <rect
      key={x}
      x={x}
      y={y}
      width="48"
      height={height}
      rx="6"
      fill="none"
      stroke={EDGE}
      strokeWidth="1.5"
    />
  ));
}

export function FullPage() {
  return (
    <SketchPage>
      <SketchLine y={26} width={80} fill={SKETCH_HEADING} />
      {TEXT_LINES.map((width, i) => (
        <SketchLine key={i} y={40 + i * 10} width={width} />
      ))}
      <Choices y={124} height={34} />
      <SketchLine y={166} width={150} />
    </SketchPage>
  );
}

export function QuietPage() {
  return (
    <SketchPage>
      <SketchLine y={26} width={80} fill={SKETCH_HEADING} />
      <Choices y={48} height={44} />
      <circle cx="236" cy="124" r="25" fill="#3a3560" stroke="#a48cff" strokeWidth="1.5" />
      <path
        d="M228.5 118a7.5 7.5 0 1 1 10.5 6.8c-2.2 1-3 2-3 4.2M236 135.5h.01"
        fill="none"
        stroke="#e9e4ff"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </SketchPage>
  );
}

export function HelpInPlace() {
  return (
    <SketchPage>
      <SketchLine y={26} width={56} fill={SKETCH_HEADING} />
      <rect
        x="146"
        y="19"
        width="66"
        height="19"
        rx="9.5"
        fill="#6257e2"
        stroke="#cfc4ff"
        strokeWidth="1.5"
      />
      <SketchLine x={158} y={26} width={42} fill="#fff" />
      <Choices y={48} height={44} />
      <rect
        x="188"
        y="80"
        width="106"
        height="70"
        rx="10"
        fill="#f5efe0"
        stroke="#a48cff"
        strokeWidth="2"
      />
      <SketchLine x={200} y={94} width={62} fill="#8d8a80" />
      <SketchLine x={200} y={104} width={44} fill="#8d8a80" />
      <rect x="232" y="118" width="50" height="18" rx="5" fill="#cfe5c8" />
    </SketchPage>
  );
}
