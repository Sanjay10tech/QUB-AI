"use client";

import { useLiveDiagram } from "./useLiveDiagram";

export function AppliedAiDiagram() {
  const diagramRef = useLiveDiagram();

  return (
    <svg
      ref={diagramRef}
      className="live-diagram applied-ai-diagram block h-full w-full"
      data-running="false"
      role="img"
      aria-labelledby="applied-ai-diagram-title applied-ai-diagram-description"
      viewBox="0 0 960 540"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="applied-ai-diagram-title">Applied AI workflow from input to production</title>
      <desc id="applied-ai-diagram-description">Input moves through Context, Knowledge, a central AI model, Evaluation and Production in a continuous, monitored workflow.</desc>
      <defs>
        <linearGradient id="ai-background" x1="70" y1="60" x2="900" y2="500" gradientUnits="userSpaceOnUse">
          <stop stopColor="#14130d" /><stop offset=".5" stopColor="#091719" /><stop offset="1" stopColor="#071316" />
        </linearGradient>
        <radialGradient id="ai-ambient" cx="0" cy="0" r="1" gradientTransform="matrix(0 285 -430 0 500 270)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#24a860" stopOpacity=".16" /><stop offset=".55" stopColor="#b08c28" stopOpacity=".08" /><stop offset="1" stopColor="#24a860" stopOpacity="0" />
        </radialGradient>
        <pattern id="ai-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0v32" fill="none" stroke="#d8d4bb" strokeOpacity=".055" />
        </pattern>
        <filter id="ai-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="ai-flow" x1="200" y1="250" x2="820" y2="400" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e6c766" stopOpacity=".55" /><stop offset=".5" stopColor="#4ade80" /><stop offset="1" stopColor="#4ade80" stopOpacity=".45" />
        </linearGradient>
      </defs>

      <rect width="960" height="540" fill="url(#ai-background)" />
      <rect width="960" height="540" fill="url(#ai-ambient)" />
      <rect width="960" height="540" fill="url(#ai-grid)" />
      <ellipse cx="595" cy="278" rx="188" ry="166" fill="#4ade80" fillOpacity=".055" className="ai-ambient-halo" />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path id="ai-path-input-context" className="diagram-path-base" d="M208 260c40 0 39-158 77-158" />
        <path id="ai-path-context-knowledge" className="diagram-path-base" d="M372 150c40 55 40 165 0 220" />
        <path id="ai-path-knowledge-model" className="diagram-path-base" d="M449 408c47 0 35-112 61-112" />
        <path id="ai-path-model-evaluation" className="diagram-path-base" d="M680 245c36 0 22-143 55-143" />
        <path id="ai-path-evaluation-production" className="diagram-path-base" d="M822 150c45 55 45 165 0 220" />
        <path className="diagram-flow-line ai-flow-input" d="M208 260c40 0 39-158 77-158" />
        <path className="diagram-flow-line ai-flow-context" d="M372 150c40 55 40 165 0 220" />
        <path className="diagram-flow-line ai-flow-knowledge" d="M449 408c47 0 35-112 61-112" />
        <path className="diagram-flow-line ai-flow-evaluation" d="M680 245c36 0 22-143 55-143" />
        <path className="diagram-flow-line ai-flow-production" d="M822 150c45 55 45 165 0 220" />
      </g>

      <g className="diagram-packets" fill="#a6ffc0" filter="url(#ai-glow)">
        <circle r="4"><animateMotion dur="3.1s" begin="indefinite" repeatCount="indefinite"><mpath href="#ai-path-input-context" /></animateMotion></circle>
        <circle r="4"><animateMotion dur="4.8s" begin="indefinite" repeatCount="indefinite"><mpath href="#ai-path-context-knowledge" /></animateMotion></circle>
        <circle r="4"><animateMotion dur="3.4s" begin="indefinite" repeatCount="indefinite"><mpath href="#ai-path-knowledge-model" /></animateMotion></circle>
        <circle r="4.5"><animateMotion dur="3.8s" begin="indefinite" repeatCount="indefinite"><mpath href="#ai-path-model-evaluation" /></animateMotion></circle>
        <circle r="4"><animateMotion dur="4.6s" begin="indefinite" repeatCount="indefinite"><mpath href="#ai-path-evaluation-production" /></animateMotion></circle>
      </g>

      <g className="diagram-node ai-stage ai-stage-input">
        <rect className="diagram-node-card" x="40" y="215" width="168" height="110" rx="17" />
        <text className="diagram-node-kicker" x="60" y="244">01 / INPUT</text>
        <text className="diagram-node-title" x="60" y="274">User intent</text>
        <text className="diagram-node-detail" x="60" y="296">question · task · signal</text>
        <circle className="diagram-status" cx="188" cy="237" r="4" />
      </g>
      <g className="diagram-node ai-stage ai-stage-context">
        <rect className="diagram-node-card" x="285" y="55" width="174" height="95" rx="16" />
        <text className="diagram-node-kicker" x="305" y="81">02 / CONTEXT</text>
        <text className="diagram-node-title" x="305" y="111">Request context</text>
        <text className="diagram-node-detail" x="305" y="132">identity · policy · intent</text>
        <circle className="diagram-status" cx="439" cy="77" r="4" />
      </g>
      <g className="diagram-node ai-stage ai-stage-knowledge">
        <rect className="diagram-node-card" x="285" y="370" width="174" height="95" rx="16" />
        <text className="diagram-node-kicker" x="305" y="396">03 / KNOWLEDGE</text>
        <text className="diagram-node-title" x="305" y="426">Grounded context</text>
        <text className="diagram-node-detail" x="305" y="447">retrieval · sources</text>
        <circle className="diagram-status" cx="439" cy="392" r="4" />
      </g>
      <g className="diagram-node ai-stage ai-stage-evaluation">
        <rect className="diagram-node-card" x="735" y="55" width="185" height="95" rx="16" />
        <text className="diagram-node-kicker" x="755" y="81">05 / EVALUATION</text>
        <text className="diagram-node-title" x="755" y="111">Quality checks</text>
        <text className="diagram-node-detail" x="755" y="132">safety · evidence</text>
        <circle className="diagram-status" cx="900" cy="77" r="4" />
      </g>
      <g className="diagram-node ai-stage ai-stage-production">
        <rect className="diagram-node-card" x="735" y="370" width="185" height="95" rx="16" />
        <text className="diagram-node-kicker" x="755" y="396">06 / PRODUCTION</text>
        <text className="diagram-node-title" x="755" y="426">Useful output</text>
        <text className="diagram-node-detail" x="755" y="447">observe · improve</text>
        <circle className="diagram-status" cx="900" cy="392" r="4" />
      </g>

      <g className="ai-processing-core">
        <circle className="ai-core-backplate" cx="595" cy="278" r="87" />
        <circle className="ai-rotating-ring" cx="595" cy="278" r="76" />
        <circle className="ai-core-ring" cx="595" cy="278" r="61" />
        <circle className="ai-core-center" cx="595" cy="278" r="37" />
        <path className="ai-core-symbol" d="M595 254v48m-24-24h48m-41-17 34 34m0-34-34 34" />
        <circle className="ai-core-signal" cx="595" cy="278" r="5" />
        <text className="diagram-node-kicker ai-core-label" x="595" y="382" textAnchor="middle">04 / MODEL PROCESSING</text>
        <text className="diagram-footer ai-core-foot" x="595" y="400" textAnchor="middle">GENERATE · CHECK · REFINE</text>
      </g>
      <text className="diagram-footer" x="40" y="508">BOUNDED CONTEXT · HUMAN REVIEW</text>
      <text className="diagram-footer diagram-footer-right" x="920" y="508" textAnchor="end">CONTINUOUS EVALUATION</text>
    </svg>
  );
}
