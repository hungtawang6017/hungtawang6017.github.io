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
