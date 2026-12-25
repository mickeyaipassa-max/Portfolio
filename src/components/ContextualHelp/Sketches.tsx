import type { ReactNode } from "react";
import styles from "./HelpSections.module.css";

/* Three small drawings of a page: full, empty, and with help in place. */

const LINE = "#565a68";
const HEADING = "#a7a5c4";
const EDGE = "#8f8bb5";
const TEXT_LINES = [160, 150, 158, 132, 160, 146, 156, 90];

function Page({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" className={styles.sketch} viewBox="0 0 320 170">
      <rect
        x="62"
        y="10"
        width="196"
        height="190"
        rx="12"
        fill="#2b2e36"
        stroke="rgba(190,180,255,.4)"
        strokeWidth="1.5"
      />
      {children}
    </svg>
  );
}

function Line({ x = 80, y, width, fill = LINE }: { x?: number; y: number; width: number; fill?: string }) {
  return <rect x={x} y={y} width={width} height="5" rx="2.5" fill={fill} />;
}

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
    <Page>
      <Line y={26} width={80} fill={HEADING} />
      {TEXT_LINES.map((width, i) => (
        <Line key={i} y={40 + i * 10} width={width} />
      ))}
      <Choices y={124} height={34} />
      <Line y={166} width={150} />
    </Page>
  );
}

export function QuietPage() {
  return (
    <Page>
      <Line y={26} width={80} fill={HEADING} />
      <Choices y={48} height={44} />
      <circle cx="236" cy="124" r="25" fill="#3a3560" stroke="#a48cff" strokeWidth="1.5" />
      <path
        d="M228.5 118a7.5 7.5 0 1 1 10.5 6.8c-2.2 1-3 2-3 4.2M236 135.5h.01"
        fill="none"
        stroke="#e9e4ff"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </Page>
  );
}

export function HelpInPlace() {
  return (
    <Page>
      <Line y={26} width={56} fill={HEADING} />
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
      <Line x={158} y={26} width={42} fill="#fff" />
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
      <Line x={200} y={94} width={62} fill="#8d8a80" />
      <Line x={200} y={104} width={44} fill="#8d8a80" />
      <rect x="232" y="118" width="50" height="18" rx="5" fill="#cfe5c8" />
    </Page>
  );
}
