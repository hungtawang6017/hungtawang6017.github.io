import React from 'react';

export const DomainDiagram = () => (
  <figure
    className="drawing skills-diagram"
    style={{ '--ar': '1.35' }}
    role="img"
    aria-label="Interdisciplinary framework connecting Operations Research, Deep Learning, and Financial Management"
  >
    <svg viewBox="0 0 540 400" aria-hidden="true">
      <g className="dim">
        <line x1="40" y1="50" x2="500" y2="50" />
        <line x1="40" y1="350" x2="500" y2="350" />
        <line x1="270" y1="30" x2="270" y2="370" strokeDasharray="4 4" />
      </g>
      <g className="part">
        <rect className="fill" x="48" y="88" width="176" height="92" rx="10" />
        <text x="68" y="126" fill="currentColor" fontSize="14" fontWeight="600">
          Operations Research
        </text>
        <text x="68" y="150" fill="var(--muted)" fontSize="12">
          MDP · Pricing · Gurobi
        </text>
      </g>
      <g className="part">
        <rect className="fill" x="48" y="218" width="176" height="92" rx="10" />
        <text x="68" y="256" fill="currentColor" fontSize="14" fontWeight="600">
          Financial Accounting
        </text>
        <text x="68" y="280" fill="var(--muted)" fontSize="12">
          Cost · Audit · Valuation
        </text>
      </g>
      <g className="dim">
        <path className="ln" d="M224 134 C264 134, 276 200, 314 200" />
        <path className="ln" d="M224 264 C264 264, 276 200, 314 200" />
      </g>
      <g className="part">
        <rect className="acc" x="314" y="148" width="182" height="104" rx="12" />
        <text x="336" y="190" fill="var(--accent-ink)" fontSize="15" fontWeight="600">
          Decision Systems
        </text>
        <text x="336" y="216" fill="var(--accent-ink)" fontSize="12" opacity="0.9">
          Deep Learning &amp; Optimization
        </text>
      </g>
    </svg>
  </figure>
);

const PROJECT_SVGS = [
  // 0: Dynamic Pricing (Reference Price & Demand Curve)
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <g className="dim">
      <line x1="40" y1="152" x2="324" y2="152" />
      <line x1="40" y1="30" x2="40" y2="152" />
      <line x1="40" y1="92" x2="324" y2="92" strokeDasharray="3 4" />
    </g>
    <path className="ln" d="M48 52 C118 58, 178 118, 314 142" />
    <path
      d="M48 134 C112 108, 178 44, 246 58 C278 65, 300 92, 314 114"
      fill="none"
      stroke="var(--accent)"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="196" cy="59" r="5" fill="var(--accent)" />
    <text x="48" y="34" fill="var(--muted)" fontSize="11">
      Optimal Price Trajectory p*(t)
    </text>
  </svg>,
  // 1: AI CUP Table Tennis (Waveform -> Spectrogram -> Hybrid)
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <path
      className="ln"
      d="M28 96 L46 96 L54 58 L64 134 L74 44 L84 144 L94 74 L104 112 L114 96 L132 96"
    />
    <path className="ln" d="M138 96 L158 96" />
    <g className="part">
      <rect className="fill" x="164" y="48" width="74" height="96" rx="6" />
      <line x1="174" y1="74" x2="228" y2="74" stroke="var(--accent)" strokeWidth="4" />
      <line x1="174" y1="92" x2="216" y2="92" stroke="currentColor" strokeWidth="4" />
      <line x1="174" y1="110" x2="224" y2="110" stroke="var(--accent)" strokeWidth="4" />
      <line x1="174" y1="128" x2="206" y2="128" stroke="currentColor" strokeWidth="4" />
    </g>
    <path className="ln" d="M238 96 L258 96" />
    <rect className="acc" x="262" y="64" width="74" height="64" rx="8" />
    <text x="275" y="92" fill="var(--accent-ink)" fontSize="12" fontWeight="600">
      CNN +
    </text>
    <text x="272" y="110" fill="var(--accent-ink)" fontSize="11">
      LightGBM
    </text>
  </svg>,
  // 2: GenAI Hackathon (Camera -> Kinesis -> S3 -> Bedrock)
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <rect className="fill" x="24" y="72" width="66" height="46" rx="6" />
    <text x="37" y="99" fill="currentColor" fontSize="11">
      Linux
    </text>
    <path className="ln" d="M90 95 L112 95" />
    <rect className="fill" x="112" y="72" width="70" height="46" rx="6" />
    <text x="125" y="99" fill="currentColor" fontSize="11">
      Kinesis
    </text>
    <path className="ln" d="M182 95 L204 95" />
    <rect className="acc" x="204" y="64" width="132" height="62" rx="8" />
    <text x="220" y="92" fill="var(--accent-ink)" fontSize="12" fontWeight="600">
      Bedrock Agent
    </text>
    <text x="220" y="110" fill="var(--accent-ink)" fontSize="11" opacity="0.9">
      Lambda + S3
    </text>
  </svg>,
  // 3: Chunghwa Post Big Data (ARIMA + Huff 7.5x Lift)
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <g className="dim">
      <line x1="42" y1="150" x2="322" y2="150" />
    </g>
    <rect className="fill" x="64" y="116" width="38" height="34" rx="4" />
    <rect className="fill" x="122" y="102" width="38" height="48" rx="4" />
    <rect className="fill" x="180" y="88" width="38" height="62" rx="4" />
    <rect className="acc" x="238" y="40" width="46" height="110" rx="5" />
    <text x="244" y="32" fill="var(--accent)" fontSize="12" fontWeight="600">
      7.5x
    </text>
    <text x="64" y="34" fill="var(--muted)" fontSize="11">
      ARIMA + Huff Placement
    </text>
  </svg>,
  // 4: AHP + PCA Portfolio Bot
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <rect className="acc" x="134" y="32" width="92" height="34" rx="6" />
    <text x="150" y="54" fill="var(--accent-ink)" fontSize="12" fontWeight="600">
      AHP Rank
    </text>
    <path
      className="ln"
      d="M180 66 L180 86 M76 86 L284 86 M76 86 L76 106 M180 86 L180 106 M284 86 L284 106"
    />
    <rect className="fill" x="34" y="106" width="84" height="44" rx="6" />
    <text x="56" y="132" fill="currentColor" fontSize="11">
      TEJ
    </text>
    <rect className="fill" x="138" y="106" width="84" height="44" rx="6" />
    <text x="164" y="132" fill="currentColor" fontSize="11">
      PCA
    </text>
    <rect className="fill" x="242" y="106" width="84" height="44" rx="6" />
    <text x="256" y="132" fill="currentColor" fontSize="11">
      LINE Bot
    </text>
  </svg>,
  // 5: NCKU Case Competition (Site & Break-Even Curve)
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <g className="dim">
      <line x1="44" y1="150" x2="318" y2="150" />
      <line x1="44" y1="36" x2="44" y2="150" />
    </g>
    <line
      x1="54"
      y1="120"
      x2="306"
      y2="68"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeDasharray="4 3"
    />
    <line x1="54" y1="142" x2="306" y2="42" stroke="var(--accent)" strokeWidth="2.4" />
    <circle cx="164" cy="98" r="5" fill="var(--accent)" />
    <text x="56" y="34" fill="var(--muted)" fontSize="11">
      Break-Even &amp; Expansion
    </text>
  </svg>,
];

export const ProjectPanelVisual = ({ index, title }) => (
  <div className="panel panel--top panel--wide" role="img" aria-label={title}>
    <div className="project-diagram-wrap">
      <figure className="drawing project-diagram">
        {PROJECT_SVGS[index % PROJECT_SVGS.length]}
      </figure>
    </div>
  </div>
);
