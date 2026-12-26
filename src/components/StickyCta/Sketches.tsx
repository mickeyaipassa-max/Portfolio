import { SKETCH_HEADING, SketchLine, SketchPage } from "@/components/CaseKit/Sketch";

/* Three small drawings of a page: the button far away, always there, and only when needed. */

const LONG_PAGE = [128, 116, 132, 104, 126, 118, 130, 96, 122, 110, 128];
const TEXT_LINES = [160, 146, 156, 132, 158, 120, 150];

function PurpleButton({ y }: { y: number }) {
  return <rect x="80" y={y} width="160" height="14" rx="4" fill="#6257e2" stroke="#cfc4ff" strokeWidth="1.5" />;
}

export function ButtonAtTop() {
  return (
    <SketchPage>
      <path
        d="M236 60V22m-7 7 7-7 7 7"
        fill="none"
        stroke="#a48cff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {LONG_PAGE.map((width, i) => (
        <SketchLine key={i} y={26 + i * 13} width={width} />
      ))}
    </SketchPage>
  );
}

export function ButtonTwice() {
  return (
    <SketchPage>
      <SketchLine y={26} width={80} fill={SKETCH_HEADING} />
      <SketchLine y={40} width={130} />
      <PurpleButton y={54} />
      {TEXT_LINES.slice(0, 4).map((width, i) => (
        <SketchLine key={i} y={84 + i * 11} width={width} />
      ))}
      <rect x="63" y="134" width="194" height="40" fill="#3a3560" />
      <PurpleButton y={145} />
    </SketchPage>
  );
}

export function BarWhenNeeded() {
  return (
    <SketchPage>
      <SketchLine y={26} width={80} fill={SKETCH_HEADING} />
      {TEXT_LINES.map((width, i) => (
        <SketchLine key={i} y={42 + i * 11} width={width} />
      ))}
      <rect x="63" y="128" width="194" height="46" fill="#f5efe0" />
      <path d="M63 128h194" stroke="#a48cff" strokeWidth="2" />
      <rect x="76" y="139" width="94" height="20" rx="4" fill="#fff" stroke="#8d8a80" />
      <rect x="76" y="139" width="16" height="20" rx="4" fill="#0064a8" />
      <rect x="178" y="139" width="66" height="20" rx="4" fill="#eda50f" />
    </SketchPage>
  );
}
