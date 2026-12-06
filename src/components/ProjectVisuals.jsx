import React, { useEffect, useId, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

const SKILLS_HUB_SPEC = {
  layout: 'hub',
  ground: 'rings glow',
  curve: 'curve',
  alt: 'Decision Systems hub connecting Python, PyTorch, PostgreSQL, AWS, Docker, React and GitHub.',
  motion: { cycle: 3.4 },
  center: {
    label: 'Decision Systems',
    icon: 'ui:cpu',
    tone: 'accent',
  },
  spokes: [
    { label: 'Python', icon: 'python' },
    { label: 'PyTorch', icon: 'pytorch' },
    { label: 'PostgreSQL', icon: 'postgres' },
    { label: 'AWS', icon: 'aws' },
    { label: 'Docker', icon: 'docker' },
    { label: 'React', icon: 'react' },
    { label: 'GitHub', icon: 'github' },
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

const PricingCurveVisual = ({ uid }) => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <defs>
      <linearGradient id={`p-grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--panel-accent, var(--accent))" stopOpacity="0.28" />
        <stop offset="100%" stopColor="var(--panel-accent, var(--accent))" stopOpacity="0.02" />
      </linearGradient>
    </defs>
    <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1">
      <line x1="36" y1="154" x2="324" y2="154" />
      <line x1="36" y1="96" x2="324" y2="96" strokeDasharray="3 4" />
    </g>
    <path
      d="M42 138 C108 112, 168 46, 236 58 C272 64, 298 92, 318 118 L318 154 L42 154 Z"
      fill={`url(#p-grad-${uid})`}
    />
    <path
      d="M42 54 C112 60, 178 118, 318 144"
      fill="none"
      stroke="currentColor"
      strokeOpacity="0.45"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M42 138 C108 112, 168 46, 236 58 C272 64, 298 92, 318 118"
      fill="none"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <circle cx="194" cy="58" r="9" fill="var(--panel-accent, var(--accent))" fillOpacity="0.18" />
    <circle cx="194" cy="58" r="4.5" fill="var(--panel-accent, var(--accent))" />
    <text x="42" y="34" fill="currentColor" fillOpacity="0.72" fontSize="11.5" fontWeight="500">
      Optimal Price Trajectory p*(t)
    </text>
  </svg>
);

const SpectrogramVisual = ({ uid }) => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <defs>
      <linearGradient id={`s-grad-${uid}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.4" />
        <stop offset="65%" stopColor="var(--panel-accent, var(--accent))" stopOpacity="0.95" />
        <stop offset="100%" stopColor="var(--panel-accent, var(--accent))" stopOpacity="0.7" />
      </linearGradient>
    </defs>
    <path
      d="M32 98 C44 98, 48 58, 56 58 C64 58, 66 136, 74 136 C82 136, 86 42, 94 42 C102 42, 106 142, 114 142 C122 142, 126 70, 134 70 C142 70, 146 118, 154 118 C162 118, 166 96, 178 96"
      fill="none"
      stroke={`url(#s-grad-${uid})`}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <g fill="currentColor" fillOpacity="0.16">
      <rect x="196" y="54" width="128" height="10" rx="5" />
      <rect x="196" y="76" width="96" height="10" rx="5" />
      <rect x="196" y="98" width="114" height="10" rx="5" />
      <rect x="196" y="120" width="84" height="10" rx="5" />
    </g>
    <rect x="196" y="76" width="68" height="10" rx="5" fill="var(--panel-accent, var(--accent))" />
    <rect
      x="196"
      y="98"
      width="92"
      height="10"
      rx="5"
      fill="var(--panel-accent, var(--accent))"
      fillOpacity="0.65"
    />
    <text x="196" y="40" fill="currentColor" fillOpacity="0.72" fontSize="11.5" fontWeight="500">
      FFT + CNN / LightGBM
    </text>
  </svg>
);

const CloudAgentFlowVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <g stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.6" fill="none">
      <path d="M84 95 C106 95, 108 95, 130 95" />
      <path d="M188 95 C212 95, 212 62, 238 62" />
      <path d="M188 95 L238 95" />
      <path d="M188 95 C212 95, 212 128, 238 128" />
    </g>
    <circle cx="62" cy="95" r="22" fill="var(--card)" stroke="currentColor" strokeOpacity="0.16" />
    <text x="62" y="99" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="600">
      Stream
    </text>
    <rect x="130" y="73" width="58" height="44" rx="14" fill="var(--panel-accent, var(--accent))" />
    <text
      x="159"
      y="99"
      textAnchor="middle"
      fill="var(--panel-accent-ink, var(--accent-ink))"
      fontSize="11"
      fontWeight="600"
    >
      Bedrock
    </text>
    <g fill="var(--card)" stroke="currentColor" strokeOpacity="0.14">
      <rect x="238" y="48" width="86" height="28" rx="14" />
      <rect x="238" y="81" width="86" height="28" rx="14" />
      <rect x="238" y="114" width="86" height="28" rx="14" />
    </g>
    <g fill="currentColor" fontSize="10.5" fontWeight="500" textAnchor="middle">
      <text x="281" y="66">
        AWS Kinesis
      </text>
      <text x="281" y="99">
        S3 Storage
      </text>
      <text x="281" y="132">
        Agent Reply
      </text>
    </g>
  </svg>
);

const SpatialLiftVisual = ({ uid }) => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <defs>
      <linearGradient id={`b-grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--panel-accent, var(--accent))" stopOpacity="1" />
        <stop offset="100%" stopColor="var(--panel-accent, var(--accent))" stopOpacity="0.45" />
      </linearGradient>
    </defs>
    <line x1="42" y1="150" x2="318" y2="150" stroke="currentColor" strokeOpacity="0.16" />
    <rect x="64" y="114" width="38" height="36" rx="10" fill="currentColor" fillOpacity="0.14" />
    <rect x="122" y="98" width="38" height="52" rx="10" fill="currentColor" fillOpacity="0.2" />
    <rect x="180" y="82" width="38" height="68" rx="10" fill="currentColor" fillOpacity="0.26" />
    <rect x="238" y="42" width="46" height="108" rx="12" fill={`url(#b-grad-${uid})`} />
    <path
      d="M83 104 C132 92, 194 74, 261 36"
      fill="none"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2"
      strokeDasharray="3 4"
      strokeLinecap="round"
    />
    <text
      x="261"
      y="29"
      textAnchor="middle"
      fill="var(--panel-accent, var(--accent))"
      fontSize="12.5"
      fontWeight="700"
    >
      7.5x
    </text>
    <text x="48" y="34" fill="currentColor" fillOpacity="0.72" fontSize="11.5" fontWeight="500">
      ARIMA + Huff Spatial Lift
    </text>
  </svg>
);

const PortfolioTreeVisual = () => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <g stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.6" fill="none">
      <path d="M180 68 C180 88, 76 80, 76 112" />
      <path d="M180 68 L180 112" />
      <path d="M180 68 C180 88, 284 80, 284 112" />
    </g>
    <rect
      x="126"
      y="34"
      width="108"
      height="34"
      rx="17"
      fill="var(--panel-accent, var(--accent))"
    />
    <text
      x="180"
      y="55"
      textAnchor="middle"
      fill="var(--panel-accent-ink, var(--accent-ink))"
      fontSize="12"
      fontWeight="600"
    >
      AHP Ranking
    </text>
    <g fill="var(--card)" stroke="currentColor" strokeOpacity="0.14">
      <rect x="36" y="112" width="80" height="36" rx="18" />
      <rect x="140" y="112" width="80" height="36" rx="18" />
      <rect x="244" y="112" width="80" height="36" rx="18" />
    </g>
    <g fill="currentColor" fontSize="11" fontWeight="500" textAnchor="middle">
      <text x="76" y="134">
        TEJ SQL
      </text>
      <text x="180" y="134">
        PCA
      </text>
      <text x="284" y="134">
        LINE Bot
      </text>
    </g>
  </svg>
);

const BreakEvenVisual = ({ uid }) => (
  <svg viewBox="0 0 360 190" aria-hidden="true">
    <defs>
      <linearGradient id={`be-grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--panel-accent, var(--accent))" stopOpacity="0.22" />
        <stop offset="100%" stopColor="var(--panel-accent, var(--accent))" stopOpacity="0" />
      </linearGradient>
    </defs>
    <line x1="42" y1="150" x2="318" y2="150" stroke="currentColor" strokeOpacity="0.16" />
    <path d="M168 96 L310 42 L310 68 Z" fill={`url(#be-grad-${uid})`} />
    <line
      x1="50"
      y1="120"
      x2="310"
      y2="68"
      stroke="currentColor"
      strokeOpacity="0.5"
      strokeWidth="1.75"
      strokeDasharray="4 4"
    />
    <line
      x1="50"
      y1="142"
      x2="310"
      y2="42"
      stroke="var(--panel-accent, var(--accent))"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <circle cx="168" cy="96" r="9" fill="var(--panel-accent, var(--accent))" fillOpacity="0.18" />
    <circle cx="168" cy="96" r="4.5" fill="var(--panel-accent, var(--accent))" />
    <text x="48" y="34" fill="currentColor" fillOpacity="0.72" fontSize="11.5" fontWeight="500">
      Break-Even &amp; Expansion
    </text>
  </svg>
);

export const ProjectPanelVisual = ({ index, title }) => {
  const uid = useId().replace(/:/g, '');
  const visuals = [
    <PricingCurveVisual key="0" uid={uid} />,
    <SpectrogramVisual key="1" uid={uid} />,
    <CloudAgentFlowVisual key="2" />,
    <SpatialLiftVisual key="3" uid={uid} />,
    <PortfolioTreeVisual key="4" />,
    <BreakEvenVisual key="5" uid={uid} />,
  ];

  return (
    <div className="panel panel--top panel--wide" role="img" aria-label={title}>
      <div className="project-diagram-wrap">
        <figure className="drawing project-diagram">{visuals[index % visuals.length]}</figure>
      </div>
    </div>
  );
};
