import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

const SKILLS_HUB_SPEC = {
  layout: 'hub',
  ground: 'rings glow',
  curve: 'curve',
  alt: 'My Professions hub connecting OR & Gurobi, Python, PyTorch & DL, C# / C++, PostgreSQL, AWS, React, and Finance & Audit.',
  motion: { cycle: 3.4 },
  center: {
    label: 'My Professions',
    icon: 'ui:sparkles',
    tone: 'accent',
  },
  spokes: [
    { label: 'Python', icon: 'python' },
    { label: 'PyTorch & DL', icon: 'pytorch' },
    { label: 'OR & Gurobi', icon: 'ui:layers' },
    { label: 'C# / C++', icon: 'ui:cpu' },
    { label: 'PostgreSQL', icon: 'postgres' },
    { label: 'AWS', icon: 'aws' },
    { label: 'React', icon: 'react' },
    { label: 'Finance & Audit', icon: 'ui:globe' },
  ],
};

export const DomainDiagram = () => {
  const { theme } = useTheme();
  const hostRef = useRef(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    let cancelled = false;
    let instance = null;

    const mountHub = () => {
      if (cancelled || !window.TPDiagram?.mount) return false;
      instance = window.TPDiagram.mount(el, SKILLS_HUB_SPEC, { iconBase: '/assets/icons/' });
      return true;
    };

    const onReady = () => {
      mountHub();
    };

    if (!mountHub()) {
      window.addEventListener('tp-kit-ready', onReady, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('tp-kit-ready', onReady);
      if (instance && typeof instance.destroy === 'function') {
        instance.destroy();
      }
    };
  }, [theme]);

  return <div ref={hostRef} className="dg" role="img" aria-label={SKILLS_HUB_SPEC.alt} />;
};

// 0: Airline ticket pricing & flight route
const FlightTicketVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Boarding pass card */}
    <rect
      x="46"
      y="34"
      width="268"
      height="122"
      rx="18"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    {/* Perforation divider */}
    <line
      x1="232"
      y1="46"
      x2="232"
      y2="144"
      stroke="currentColor"
      strokeOpacity="0.16"
      strokeWidth="1.5"
      strokeDasharray="4 4"
    />
    {/* Airport codes */}
    <text x="68" y="70" fill="currentColor" fontSize="20" fontWeight="700" letterSpacing="-0.02em">
      TPE
    </text>
    <text x="180" y="70" fill="currentColor" fontSize="20" fontWeight="700" letterSpacing="-0.02em">
      NRT
    </text>
    {/* Flight arc & plane */}
    <path
      d="M114 63 C136 45, 152 45, 174 63"
      fill="none"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2"
      strokeDasharray="3 3"
      strokeLinecap="round"
    />
    <path d="M148 49 l-7 -4 2 4 -2 4 z" fill="var(--panel-accent, var(--accent))" />
    {/* Seat & flight meta */}
    <text x="68" y="96" fill="currentColor" fillOpacity="0.58" fontSize="11">
      Seat Inventory · Limited
    </text>
    <rect x="68" y="110" width="144" height="6" rx="3" fill="currentColor" fillOpacity="0.1" />
    <rect x="68" y="110" width="98" height="6" rx="3" fill="var(--panel-accent, var(--accent))" />
    <text x="68" y="136" fill="currentColor" fillOpacity="0.52" fontSize="10.5">
      Booking Horizon · Live
    </text>
    {/* Fare stub */}
    <text x="273" y="72" textAnchor="middle" fill="currentColor" fillOpacity="0.58" fontSize="10.5">
      DYNAMIC FARE
    </text>
    <rect x="244" y="84" width="58" height="28" rx="14" fill="var(--panel-accent, var(--accent))" />
    <text
      x="273"
      y="102"
      textAnchor="middle"
      fill="var(--panel-accent-ink, var(--accent-ink))"
      fontSize="11"
      fontWeight="700"
    >
      Optimal
    </text>
    <text x="273" y="134" textAnchor="middle" fill="currentColor" fillOpacity="0.52" fontSize="10">
      Segment Pricing
    </text>
  </svg>
);

// 1: Smart table tennis racket & ball rally
const TableTennisVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Table surface & net */}
    <line
      x1="56"
      y1="148"
      x2="304"
      y2="148"
      stroke="currentColor"
      strokeOpacity="0.22"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="184"
      y1="120"
      x2="184"
      y2="148"
      stroke="currentColor"
      strokeOpacity="0.35"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Ball trajectory */}
    <path
      d="M150 74 C196 36, 242 54, 276 112"
      fill="none"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2.2"
      strokeDasharray="4 4"
      strokeLinecap="round"
    />
    {/* Paddle handle */}
    <path d="M106 118 L74 148 L88 158 L118 126 Z" fill="currentColor" fillOpacity="0.72" />
    {/* Paddle blade */}
    <ellipse
      cx="124"
      cy="92"
      rx="36"
      ry="42"
      transform="rotate(-38 124 92)"
      fill="var(--panel-accent, var(--accent))"
    />
    <ellipse
      cx="124"
      cy="92"
      rx="28"
      ry="34"
      transform="rotate(-38 124 92)"
      fill="none"
      stroke="var(--panel-accent-ink, var(--accent-ink))"
      strokeOpacity="0.25"
      strokeWidth="1.5"
    />
    {/* Sensor dot on racket */}
    <circle cx="94" cy="134" r="5" fill="var(--card)" />
    <circle cx="94" cy="134" r="2.5" fill="var(--panel-accent, var(--accent))" />
    {/* Ping-pong ball & impact ripples */}
    <circle cx="276" cy="112" r="16" fill="var(--panel-accent, var(--accent))" fillOpacity="0.16" />
    <circle cx="276" cy="112" r="9" fill="var(--card)" stroke="currentColor" strokeOpacity="0.2" />
    <text x="276" y="140" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="10.5">
      Racket Motion Sensor
    </text>
  </svg>
);

// 2: Smart patient care camera & check-in reply
const PatientCareVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Camera feed card */}
    <rect
      x="46"
      y="42"
      width="134"
      height="106"
      rx="16"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    {/* Camera lens & status */}
    <circle cx="113" cy="88" r="24" fill="var(--panel-accent, var(--accent))" fillOpacity="0.14" />
    <circle cx="113" cy="88" r="13" fill="var(--panel-accent, var(--accent))" />
    <circle
      cx="117"
      cy="84"
      r="3.5"
      fill="var(--panel-accent-ink, var(--accent-ink))"
      fillOpacity="0.7"
    />
    <circle cx="64" cy="58" r="4" fill="var(--panel-accent, var(--accent))" />
    <text x="74" y="62" fill="currentColor" fillOpacity="0.65" fontSize="10.5" fontWeight="600">
      WARD CAM
    </text>
    <text
      x="113"
      y="132"
      textAnchor="middle"
      fill="currentColor"
      fillOpacity="0.58"
      fontSize="10.5"
    >
      Expression Check
    </text>
    {/* Connecting stream curve */}
    <path
      d="M180 95 C198 95, 196 95, 214 95"
      fill="none"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2"
      strokeDasharray="3 3"
    />
    {/* Care message bubbles */}
    <rect
      x="214"
      y="50"
      width="102"
      height="40"
      rx="14"
      fill="var(--panel-accent, var(--accent))"
    />
    <text
      x="265"
      y="68"
      textAnchor="middle"
      fill="var(--panel-accent-ink, var(--accent-ink))"
      fontSize="10.5"
      fontWeight="600"
    >
      Care Assistant
    </text>
    <text
      x="265"
      y="82"
      textAnchor="middle"
      fill="var(--panel-accent-ink, var(--accent-ink))"
      fillOpacity="0.88"
      fontSize="10"
    >
      &ldquo;Need water?&rdquo;
    </text>
    <rect
      x="214"
      y="102"
      width="102"
      height="36"
      rx="14"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    <text x="265" y="124" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="500">
      Nurse Alert Ready
    </text>
  </svg>
);

// 3: Chunghwa Post iBox smart parcel locker & location pin
const ParcelLockerVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Locker cabinet */}
    <rect
      x="54"
      y="36"
      width="148"
      height="118"
      rx="14"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.14"
    />
    {/* Locker doors */}
    <g fill="currentColor" fillOpacity="0.08">
      <rect x="66" y="48" width="38" height="28" rx="6" />
      <rect x="110" y="48" width="38" height="28" rx="6" />
      <rect x="154" y="48" width="36" height="28" rx="6" />
      <rect x="66" y="82" width="38" height="28" rx="6" />
      <rect x="154" y="82" width="36" height="28" rx="6" />
      <rect x="66" y="116" width="58" height="26" rx="6" />
      <rect x="130" y="116" width="60" height="26" rx="6" />
    </g>
    {/* Highlighted active parcel compartment */}
    <rect x="110" y="82" width="38" height="28" rx="6" fill="var(--panel-accent, var(--accent))" />
    <rect
      x="119"
      y="90"
      width="20"
      height="12"
      rx="2.5"
      fill="var(--panel-accent-ink, var(--accent-ink))"
    />
    {/* Location pin & spot marker */}
    <path
      d="M268 46 C250 46, 236 60, 236 78 C236 102, 268 128, 268 128 C268 128, 300 102, 300 78 C300 60, 286 46, 268 46 Z"
      fill="var(--panel-accent, var(--accent))"
      fillOpacity="0.16"
    />
    <circle cx="268" cy="76" r="18" fill="var(--panel-accent, var(--accent))" />
    <text
      x="268"
      y="81"
      textAnchor="middle"
      fill="var(--panel-accent-ink, var(--accent-ink))"
      fontSize="11"
      fontWeight="700"
    >
      iBox
    </text>
    <text
      x="268"
      y="148"
      textAnchor="middle"
      fill="currentColor"
      fillOpacity="0.65"
      fontSize="11"
      fontWeight="500"
    >
      Optimal iBox Spot
    </text>
  </svg>
);

// 4: Stock screening & portfolio selection
const PortfolioPickVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Screener card */}
    <rect
      x="54"
      y="30"
      width="252"
      height="130"
      rx="18"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    {/* Header */}
    <text x="72" y="54" fill="currentColor" fontSize="11.5" fontWeight="700">
      Portfolio Screener
    </text>
    <rect
      x="230"
      y="40"
      width="60"
      height="20"
      rx="10"
      fill="var(--panel-accent, var(--accent))"
      fillOpacity="0.14"
    />
    <text
      x="260"
      y="54"
      textAnchor="middle"
      fill="var(--panel-accent, var(--accent))"
      fontSize="10"
      fontWeight="700"
    >
      Top Picks
    </text>
    {/* Row 1: Top picked stock */}
    <rect
      x="72"
      y="68"
      width="216"
      height="24"
      rx="8"
      fill="var(--panel-accent, var(--accent))"
      fillOpacity="0.1"
    />
    <circle cx="86" cy="80" r="4" fill="var(--panel-accent, var(--accent))" />
    <text x="98" y="84" fill="currentColor" fontSize="10.5" fontWeight="600">
      2330 · Selected
    </text>
    <rect x="208" y="77" width="56" height="6" rx="3" fill="var(--panel-accent, var(--accent))" />
    {/* Row 1: Top picked stock */}
    <rect
      x="72"
      y="68"
      width="216"
      height="24"
      rx="8"
      fill="var(--panel-accent, var(--accent))"
      fillOpacity="0.1"
    />
    <circle cx="86" cy="80" r="4" fill="var(--panel-accent, var(--accent))" />
    <text x="98" y="84" fill="currentColor" fontSize="10.5" fontWeight="600">
      2330 · Selected
    </text>
    <rect x="208" y="77" width="56" height="6" rx="3" fill="var(--panel-accent, var(--accent))" />
    <text
      x="278"
      y="84"
      textAnchor="end"
      fill="var(--panel-accent, var(--accent))"
      fontSize="10"
      fontWeight="700"
    >
      A+
    </text>
    {/* Row 2: Second picked stock */}
    <circle cx="86" cy="108" r="4" fill="var(--panel-accent, var(--accent))" fillOpacity="0.7" />
    <text x="98" y="112" fill="currentColor" fontSize="10.5" fontWeight="500">
      2454 · Selected
    </text>
    <rect
      x="208"
      y="105"
      width="44"
      height="6"
      rx="3"
      fill="var(--panel-accent, var(--accent))"
      fillOpacity="0.7"
    />
    <text
      x="278"
      y="112"
      textAnchor="end"
      fill="currentColor"
      fillOpacity="0.7"
      fontSize="10"
      fontWeight="600"
    >
      A
    </text>
    {/* Row 3: Filtered candidate */}
    <circle cx="86" cy="136" r="4" fill="currentColor" fillOpacity="0.22" />
    <text x="98" y="140" fill="currentColor" fillOpacity="0.52" fontSize="10.5">
      2317 · Hold
    </text>
    <rect x="208" y="133" width="28" height="6" rx="3" fill="currentColor" fillOpacity="0.18" />
    <text x="278" y="140" textAnchor="end" fill="currentColor" fillOpacity="0.45" fontSize="10">
      B
    </text>
  </svg>
);

// 5: AKB48 overseas expansion route & stage spotlight
const StageExpansionVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Stage spotlights / market arch */}
    <path
      d="M90 144 C132 62, 228 62, 270 144"
      fill="none"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2"
      strokeDasharray="4 4"
      strokeLinecap="round"
    />
    {/* Origin city: Tokyo */}
    <circle cx="90" cy="144" r="7" fill="currentColor" fillOpacity="0.35" />
    <rect
      x="56"
      y="108"
      width="68"
      height="24"
      rx="12"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    <text x="90" y="124" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="600">
      Tokyo
    </text>
    {/* Target hub: Stage Ticket */}
    <rect x="136" y="38" width="88" height="36" rx="18" fill="var(--panel-accent, var(--accent))" />
    <text
      x="180"
      y="60"
      textAnchor="middle"
      fill="var(--panel-accent-ink, var(--accent-ink))"
      fontSize="11"
      fontWeight="700"
    >
      AKB48 Live
    </text>
    {/* Target city: Overseas Expansion */}
    <circle cx="270" cy="144" r="12" fill="var(--panel-accent, var(--accent))" fillOpacity="0.2" />
    <circle cx="270" cy="144" r="6" fill="var(--panel-accent, var(--accent))" />
    <rect
      x="228"
      y="108"
      width="84"
      height="24"
      rx="12"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    <text x="270" y="124" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="600">
      New Market
    </text>
  </svg>
);

export const ProjectPanelVisual = ({ index, title }) => {
  const visuals = [
    <FlightTicketVisual key="0" />,
    <TableTennisVisual key="1" />,
    <PatientCareVisual key="2" />,
    <ParcelLockerVisual key="3" />,
    <PortfolioPickVisual key="4" />,
    <StageExpansionVisual key="5" />,
  ];

  return (
    <div className="panel panel--top panel--wide" role="img" aria-label={title}>
      <div className="project-diagram-wrap">
        <figure className="drawing project-diagram">{visuals[index % visuals.length]}</figure>
      </div>
    </div>
  );
};

// Works 0: NEON BREACH cyberpunk 3-tier rooftop, katana crescent slash & Sandevistan HUD
const NeonBreachVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Background skyline silhouettes */}
    <g fill="currentColor" fillOpacity="0.08">
      <rect x="34" y="54" width="40" height="106" rx="4" />
      <rect x="82" y="38" width="52" height="122" rx="4" />
      <rect x="148" y="46" width="44" height="114" rx="4" />
      <rect x="206" y="34" width="48" height="126" rx="4" />
      <rect x="266" y="48" width="56" height="112" rx="4" />
    </g>
    {/* Top-left HUD card (VIT / RAM) */}
    <rect
      x="38"
      y="24"
      width="110"
      height="42"
      rx="8"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.14"
    />
    <text x="48" y="40" fill="currentColor" fillOpacity="0.7" fontSize="9" fontWeight="700">
      VIT
    </text>
    <rect x="70" y="33" width="66" height="6" rx="3" fill="var(--panel-accent, var(--accent))" />
    <text x="48" y="56" fill="currentColor" fillOpacity="0.7" fontSize="9" fontWeight="700">
      RAM
    </text>
    <rect
      x="70"
      y="49"
      width="48"
      height="6"
      rx="3"
      fill="var(--panel-accent, var(--accent))"
      fillOpacity="0.65"
    />
    {/* Top-right Breach Time pill */}
    <rect
      x="208"
      y="24"
      width="114"
      height="24"
      rx="12"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.14"
    />
    <circle cx="222" cy="36" r="3.5" fill="var(--panel-accent, var(--accent))" />
    <text x="231" y="40" fill="currentColor" fontSize="9.5" fontWeight="600">
      BREACH 0.20x
    </text>
    {/* 3-tier Z-shaped rooftops */}
    <g fill="var(--card)" stroke="currentColor" strokeOpacity="0.16">
      <rect x="36" y="128" width="96" height="34" rx="5" />
      <rect x="138" y="106" width="92" height="56" rx="5" />
      <rect x="236" y="84" width="88" height="78" rx="5" />
    </g>
    {/* Rooftop neon rim highlights */}
    <line
      x1="40"
      y1="128"
      x2="128"
      y2="128"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <line
      x1="142"
      y1="106"
      x2="226"
      y2="106"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2.5"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />
    <line
      x1="240"
      y1="84"
      x2="320"
      y2="84"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2.5"
      strokeOpacity="0.5"
      strokeLinecap="round"
    />
    {/* Player silhouette & Sandevistan afterimage */}
    <g fill="var(--panel-accent, var(--accent))" fillOpacity="0.28" transform="translate(64, 96)">
      <circle cx="6" cy="5" r="4" />
      <rect x="2" y="10" width="8" height="14" rx="2.5" />
      <rect x="1" y="24" width="4" height="8" rx="1.5" />
      <rect x="7" y="24" width="4" height="8" rx="1.5" />
    </g>
    <g fill="var(--panel-accent, var(--accent))" transform="translate(80, 96)">
      <circle cx="6" cy="5" r="4" />
      <rect x="2" y="10" width="8" height="14" rx="2.5" />
      <rect x="1" y="24" width="4" height="8" rx="1.5" />
      <rect x="7" y="24" width="4" height="8" rx="1.5" />
    </g>
    {/* Katana crescent slash ribbon */}
    <path
      d="M90 88 C114 92, 120 118, 96 130 C110 116, 108 98, 90 88 Z"
      fill="var(--panel-accent, var(--accent))"
    />
    {/* Parried bullet tracer */}
    <line
      x1="120"
      y1="106"
      x2="174"
      y2="86"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2"
      strokeDasharray="4 3"
      strokeLinecap="round"
    />
    {/* Corporate trooper silhouette on tier 2 */}
    <g fill="currentColor" fillOpacity="0.72" transform="translate(182, 74)">
      <circle cx="6" cy="5" r="4" />
      <rect x="2" y="10" width="8" height="14" rx="2.5" />
      <rect x="1" y="24" width="4" height="8" rx="1.5" />
      <rect x="7" y="24" width="4" height="8" rx="1.5" />
    </g>
    {/* Aerial gunship silhouette above tier 3 */}
    <g fill="currentColor" fillOpacity="0.65" transform="translate(262, 54)">
      <rect x="4" y="6" width="32" height="10" rx="5" />
      <rect x="12" y="2" width="14" height="5" rx="2.5" />
      <line x1="0" y1="8" x2="10" y2="8" stroke="currentColor" strokeWidth="2" />
      <line x1="30" y1="8" x2="40" y2="8" stroke="currentColor" strokeWidth="2" />
    </g>
  </svg>
);

// Works 1: Chrome T-Rex jumping over cactus with AI autopilot arc
const DinoRunnerVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Desert horizon line */}
    <line
      x1="44"
      y1="146"
      x2="316"
      y2="146"
      stroke="currentColor"
      strokeOpacity="0.22"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Jump trajectory arc */}
    <path
      d="M98 118 C142 54, 198 54, 246 118"
      fill="none"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2"
      strokeDasharray="4 4"
      strokeLinecap="round"
    />
    {/* Stylized T-Rex silhouette mid-jump */}
    <g fill="var(--panel-accent, var(--accent))" transform="translate(88, 72)">
      <rect x="16" y="0" width="22" height="14" rx="4" />
      <rect x="30" y="10" width="8" height="4" rx="1.5" />
      <circle cx="23" cy="5" r="2" fill="var(--panel-accent-ink, var(--accent-ink))" />
      <rect x="8" y="14" width="20" height="22" rx="5" />
      <rect x="0" y="20" width="10" height="8" rx="3" />
      <rect x="12" y="34" width="6" height="10" rx="2" />
      <rect x="21" y="34" width="6" height="8" rx="2" />
    </g>
    {/* Cactus obstacle */}
    <g fill="currentColor" fillOpacity="0.68" transform="translate(174, 108)">
      <rect x="8" y="0" width="8" height="38" rx="4" />
      <rect x="0" y="10" width="6" height="14" rx="3" />
      <rect x="0" y="20" width="10" height="5" rx="2" />
      <rect x="18" y="14" width="6" height="12" rx="3" />
      <rect x="14" y="22" width="10" height="5" rx="2" />
    </g>
    {/* AI Autopilot pill */}
    <rect
      x="236"
      y="42"
      width="84"
      height="24"
      rx="12"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    <circle cx="250" cy="54" r="4" fill="var(--panel-accent, var(--accent))" />
    <text x="260" y="58" fill="currentColor" fontSize="10.5" fontWeight="600">
      ONNX AI
    </text>
  </svg>
);

// Works 1: Hand landmark skeleton mapped to hamster meme card
const HamsterGestureVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Left: Hand skeleton card */}
    <rect
      x="46"
      y="42"
      width="116"
      height="106"
      rx="16"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    {/* Palm & finger landmark lines */}
    <g stroke="var(--panel-accent, var(--accent))" strokeWidth="2" strokeLinecap="round">
      <line x1="104" y1="126" x2="82" y2="104" />
      <line x1="104" y1="126" x2="90" y2="74" />
      <line x1="104" y1="126" x2="104" y2="66" />
      <line x1="104" y1="126" x2="118" y2="74" />
      <line x1="104" y1="126" x2="130" y2="90" />
    </g>
    {/* Landmark dots */}
    <g fill="var(--panel-accent, var(--accent))">
      <circle cx="104" cy="126" r="4.5" />
      <circle cx="82" cy="104" r="3" />
      <circle cx="90" cy="74" r="3" />
      <circle cx="104" cy="66" r="3" />
      <circle cx="118" cy="74" r="3" />
      <circle cx="130" cy="90" r="3" />
    </g>
    {/* Flow connector */}
    <path
      d="M170 95 H194"
      fill="none"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2"
      strokeDasharray="3 3"
      strokeLinecap="round"
    />
    {/* Right: Hamster meme output card */}
    <rect
      x="202"
      y="42"
      width="112"
      height="106"
      rx="16"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    {/* Cute rounded hamster head */}
    <circle cx="240" cy="72" r="9" fill="var(--panel-accent, var(--accent))" fillOpacity="0.35" />
    <circle cx="276" cy="72" r="9" fill="var(--panel-accent, var(--accent))" fillOpacity="0.35" />
    <circle cx="258" cy="92" r="24" fill="var(--panel-accent, var(--accent))" fillOpacity="0.22" />
    <circle cx="250" cy="88" r="2.8" fill="currentColor" fillOpacity="0.82" />
    <circle cx="266" cy="88" r="2.8" fill="currentColor" fillOpacity="0.82" />
    <ellipse cx="258" cy="95" rx="3.5" ry="2.5" fill="var(--panel-accent, var(--accent))" />
    <text
      x="258"
      y="132"
      textAnchor="middle"
      fill="currentColor"
      fillOpacity="0.65"
      fontSize="10"
      fontWeight="600"
    >
      Gesture Matched
    </text>
  </svg>
);

// Works 2: NPV / IRR Financial Calculator & Cash-Flow Bars
const WasmCalcVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Calculator panel */}
    <rect
      x="56"
      y="34"
      width="248"
      height="122"
      rx="16"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    {/* Header badges */}
    <rect x="74" y="48" width="54" height="22" rx="11" fill="var(--panel-accent, var(--accent))" />
    <text
      x="101"
      y="63"
      textAnchor="middle"
      fill="var(--panel-accent-ink, var(--accent-ink))"
      fontSize="10.5"
      fontWeight="700"
    >
      NPV
    </text>
    <rect x="136" y="48" width="54" height="22" rx="11" fill="currentColor" fillOpacity="0.08" />
    <text x="163" y="63" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="600">
      IRR
    </text>
    <text
      x="286"
      y="63"
      textAnchor="end"
      fill="currentColor"
      fillOpacity="0.55"
      fontSize="10"
      fontWeight="600"
    >
      Wasm PWA
    </text>
    {/* Cash-flow baseline */}
    <line
      x1="74"
      y1="118"
      x2="286"
      y2="118"
      stroke="currentColor"
      strokeOpacity="0.18"
      strokeWidth="1.5"
    />
    {/* Initial outlay bar (below baseline) */}
    <rect x="86" y="118" width="26" height="24" rx="4" fill="currentColor" fillOpacity="0.22" />
    {/* Positive cash-flow bars */}
    <rect
      x="132"
      y="100"
      width="26"
      height="18"
      rx="4"
      fill="var(--panel-accent, var(--accent))"
      fillOpacity="0.45"
    />
    <rect
      x="178"
      y="92"
      width="26"
      height="26"
      rx="4"
      fill="var(--panel-accent, var(--accent))"
      fillOpacity="0.68"
    />
    <rect x="224" y="82" width="26" height="36" rx="4" fill="var(--panel-accent, var(--accent))" />
  </svg>
);

// Works 3: Travel Atlas interactive map route
const TravelAtlasVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    {/* Map card */}
    <rect
      x="54"
      y="36"
      width="252"
      height="118"
      rx="16"
      fill="var(--card)"
      stroke="currentColor"
      strokeOpacity="0.12"
    />
    {/* Subtle map grid */}
    <line x1="54" y1="76" x2="306" y2="76" stroke="currentColor" strokeOpacity="0.06" />
    <line x1="54" y1="116" x2="306" y2="116" stroke="currentColor" strokeOpacity="0.06" />
    <line x1="138" y1="36" x2="138" y2="154" stroke="currentColor" strokeOpacity="0.06" />
    <line x1="222" y1="36" x2="222" y2="154" stroke="currentColor" strokeOpacity="0.06" />
    {/* Route path */}
    <path
      d="M104 120 C142 70, 206 124, 256 76"
      fill="none"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2.5"
      strokeDasharray="5 4"
      strokeLinecap="round"
    />
    {/* Origin pin */}
    <circle cx="104" cy="120" r="8" fill="var(--panel-accent, var(--accent))" fillOpacity="0.24" />
    <circle cx="104" cy="120" r="4.5" fill="var(--panel-accent, var(--accent))" />
    <text
      x="104"
      y="140"
      textAnchor="middle"
      fill="currentColor"
      fillOpacity="0.68"
      fontSize="10"
      fontWeight="600"
    >
      Taipei
    </text>
    {/* Mid waypoint */}
    <circle cx="180" cy="96" r="4" fill="currentColor" fillOpacity="0.45" />
    {/* Destination pin */}
    <circle cx="256" cy="76" r="10" fill="var(--panel-accent, var(--accent))" fillOpacity="0.24" />
    <circle cx="256" cy="76" r="5.5" fill="var(--panel-accent, var(--accent))" />
    <text
      x="256"
      y="58"
      textAnchor="middle"
      fill="currentColor"
      fillOpacity="0.72"
      fontSize="10"
      fontWeight="600"
    >
      Kyoto
    </text>
  </svg>
);

export const WorkPanelVisual = ({ index, title }) => {
  const visuals = [
    <NeonBreachVisual key="0" />,
    <DinoRunnerVisual key="1" />,
    <HamsterGestureVisual key="2" />,
    <WasmCalcVisual key="3" />,
    <TravelAtlasVisual key="4" />,
  ];

  return (
    <div className="panel panel--top panel--wide" role="img" aria-label={title}>
      <div className="project-diagram-wrap">
        <figure className="drawing project-diagram">{visuals[index % visuals.length]}</figure>
      </div>
    </div>
  );
};
