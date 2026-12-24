import styles from "./LoopDrawing.module.css";

/** The design loop of the AI workflow case, around the a.s.r. Design System. */
export function LoopDrawing() {
  return (
    <svg role="img" aria-label="The loop Understand, Design, Build, Validate around real components from the a.s.r. Design System" viewBox="0 0 1046 1046" className={styles.loop}>
    <defs>
    <linearGradient id="loop-wa" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor="#4a6be0"/>
    <stop offset=".5" stopColor="#6a56e2"/>
    <stop offset="1" stopColor="#963cdc"/>
    </linearGradient>
    <linearGradient id="loop-wr" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stopColor="#dfe7ff"/>
    <stop offset=".5" stopColor="#9a8cff"/>
    <stop offset="1" stopColor="#b863ff"/>
    </linearGradient>
    <radialGradient id="loop-wc" cx=".5" cy=".9" r=".9">
    <stop offset="0" stopColor="#4a3f8a"/>
    <stop offset=".6" stopColor="#302e4a"/>
    <stop offset="1" stopColor="#2a2c36"/>
    </radialGradient>
    </defs>
    <circle cx="523" cy="523" r="377" fill="none" stroke="rgba(176,160,255,.30)" strokeWidth="11"/>
    <path d="M146 523A377 377 0 0 1 523 146" fill="none" stroke="#8b6bff" strokeWidth="11" className={styles.active}/>
    <circle cx="523" cy="523" r="239" fill="none" stroke="rgba(214,204,255,.45)" strokeWidth="2" strokeDasharray="4 9"/>
    <circle cx="523" cy="237" r="9" fill="#a68cff"/>
    <circle cx="523" cy="275" r="6.5" fill="#8b6bff"/>
    <circle cx="523" cy="310" r="4.5" fill="#6a56c8"/>
    <circle cx="523" cy="523" r="182" fill="url(#loop-wc)" stroke="url(#loop-wr)" strokeWidth="2.5"/>
    <g fontSize="32" fontWeight="600" fill="#ffffff" textAnchor="middle">
    <text x="523" y="473">Real components</text>
    <text x="523" y="514">from the a.s.r.</text>
    <text x="523" y="555">Design System</text>
    </g>
    <circle cx="424" cy="586" r="7" fill="#a68cff"/>
    <text x="442" y="593" fontSize="18" fontWeight="700" letterSpacing="1.4" fill="#c9baff">LIVING PLATFORM</text>
    <rect x="354.0" y="269" width="122" height="42" rx="21" fill="#2f313c" stroke="rgba(176,156,255,.5)" strokeWidth="1.5"/>
    <text x="415" y="297" textAnchor="middle" fontSize="21" fontFamily="ui-monospace, Menlo, monospace" fill="#d6c8ff">asr-tag</text>
    <rect x="281.0" y="326" width="134" height="42" rx="21" fill="#2f313c" stroke="rgba(176,156,255,.5)" strokeWidth="1.5"/>
    <text x="348" y="354" textAnchor="middle" fontSize="21" fontFamily="ui-monospace, Menlo, monospace" fill="#d6c8ff">asr-card</text>
    <rect x="616.0" y="326" width="162" height="42" rx="21" fill="#2f313c" stroke="rgba(176,156,255,.5)" strokeWidth="1.5"/>
    <text x="697" y="354" textAnchor="middle" fontSize="21" fontFamily="ui-monospace, Menlo, monospace" fill="#d6c8ff">asr-button</text>
    <rect x="268.0" y="677" width="162" height="42" rx="21" fill="#2f313c" stroke="rgba(176,156,255,.5)" strokeWidth="1.5"/>
    <text x="349" y="705" textAnchor="middle" fontSize="21" fontFamily="ui-monospace, Menlo, monospace" fill="#d6c8ff">asr-dialog</text>
    <rect x="616.0" y="677" width="162" height="42" rx="21" fill="#2f313c" stroke="rgba(176,156,255,.5)" strokeWidth="1.5"/>
    <text x="697" y="705" textAnchor="middle" fontSize="21" fontFamily="ui-monospace, Menlo, monospace" fill="#d6c8ff">asr-toggle</text>
    <rect x="376.0" y="729" width="198" height="42" rx="21" fill="#2f313c" stroke="rgba(176,156,255,.5)" strokeWidth="1.5"/>
    <text x="475" y="757" textAnchor="middle" fontSize="21" fontFamily="ui-monospace, Menlo, monospace" fill="#d6c8ff">--asr-color-*</text>
    <rect x="365.0" y="85" width="316" height="106" rx="53" fill="#7a5cff" opacity=".28"/>
    <rect x="373.0" y="93" width="300" height="90" rx="45" fill="url(#loop-wa)" stroke="url(#loop-wr)" strokeWidth="3"/>
    <text x="523" y="151" textAnchor="middle" fontSize="38" fontWeight="600" fill="#ffffff">Understand</text>
    <rect x="21.0" y="478" width="236" height="90" rx="45" fill="#282b33" stroke="url(#loop-wr)" strokeWidth="3"/>
    <text x="139" y="536" textAnchor="middle" fontSize="38" fontWeight="600" fill="#ffffff">Validate</text>
    <rect x="800.0" y="478" width="214" height="90" rx="45" fill="#282b33" stroke="url(#loop-wr)" strokeWidth="3"/>
    <text x="907" y="536" textAnchor="middle" fontSize="38" fontWeight="600" fill="#ffffff">Design</text>
    <rect x="434.0" y="862" width="178" height="90" rx="45" fill="#282b33" stroke="url(#loop-wr)" strokeWidth="3"/>
    <text x="523" y="920" textAnchor="middle" fontSize="38" fontWeight="600" fill="#ffffff">Build</text>
    </svg>
  );
}
