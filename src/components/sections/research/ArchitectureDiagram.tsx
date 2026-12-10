"use client";

import { useLiveDiagram } from "./useLiveDiagram";

export function ArchitectureDiagram() {
  const diagramRef = useLiveDiagram();

  return (
    <svg
      ref={diagramRef}
      className="live-diagram architecture-diagram block h-full w-full"
      data-running="false"
      role="img"
      aria-labelledby="architecture-diagram-title architecture-diagram-description"
      viewBox="0 0 960 540"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="architecture-diagram-title">Software architecture data flow</title>
      <desc id="architecture-diagram-description">A live request path connects API Gateway, Request Context, Trace and Decision Log, Order Service, Event Bus and Data Store.</desc>
      <defs>
        <linearGradient id="architecture-background" x1="0" y1="0" x2="960" y2="540" gradientUnits="userSpaceOnUse">
          <stop stopColor="#071b19" /><stop offset=".55" stopColor="#081317" /><stop offset="1" stopColor="#11140d" />
        </linearGradient>
        <radialGradient id="architecture-ambient" cx="0" cy="0" r="1" gradientTransform="matrix(0 270 -440 0 480 270)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1c9c58" stopOpacity=".2" /><stop offset="1" stopColor="#1c9c58" stopOpacity="0" />
        </radialGradient>
        <pattern id="architecture-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0v32" fill="none" stroke="#b7d7c5" strokeOpacity=".065" />
        </pattern>
        <filter id="architecture-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="architecture-flow" x1="220" y1="110" x2="830" y2="400" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4ade80" stopOpacity=".32" /><stop offset=".52" stopColor="#8affad" /><stop offset="1" stopColor="#e6c766" stopOpacity=".55" />
        </linearGradient>
      </defs>

      <rect width="960" height="540" fill="url(#architecture-background)" />
      <rect width="960" height="540" fill="url(#architecture-ambient)" />
      <rect width="960" height="540" fill="url(#architecture-grid)" />
      <ellipse cx="480" cy="278" rx="198" ry="150" fill="#35d978" fillOpacity=".055" className="architecture-ambient-halo" />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path id="architecture-path-gateway-context" className="diagram-path-base" d="M222 124h57" />
        <path id="architecture-path-context-trace" className="diagram-path-base" d="M374 172c0 39 36 44 76 44" />
        <path id="architecture-path-trace-order" className="diagram-path-base" d="M577 248c85-2 87-124 161-124" />
        <path id="architecture-path-event-trace" className="diagram-path-base" d="M222 398c72 0 97-78 161-78" />
        <path id="architecture-path-trace-store" className="diagram-path-base" d="M480 342c83 49 160 56 258 56" />
        <path id="architecture-path-order-store" className="diagram-path-base" d="M827 172v178" />
        <path className="diagram-flow-line" d="M222 124h57" />
        <path className="diagram-flow-line" d="M374 172c0 39 36 44 76 44" />
        <path className="diagram-flow-line" d="M577 248c85-2 87-124 161-124" />
        <path className="diagram-flow-line" d="M222 398c72 0 97-78 161-78" />
        <path className="diagram-flow-line" d="M480 342c83 49 160 56 258 56" />
        <path className="diagram-flow-line" d="M827 172v178" />
      </g>

      <g className="diagram-packets" fill="#a6ffc0" filter="url(#architecture-glow)">
        <circle r="4"><animateMotion dur="2.8s" begin="indefinite" repeatCount="indefinite"><mpath href="#architecture-path-gateway-context" /></animateMotion></circle>
        <circle r="4"><animateMotion dur="3.6s" begin="indefinite" repeatCount="indefinite"><mpath href="#architecture-path-context-trace" /></animateMotion></circle>
        <circle r="4.5"><animateMotion dur="4.1s" begin="indefinite" repeatCount="indefinite"><mpath href="#architecture-path-trace-order" /></animateMotion></circle>
        <circle r="4"><animateMotion dur="3.8s" begin="indefinite" repeatCount="indefinite"><mpath href="#architecture-path-event-trace" /></animateMotion></circle>
        <circle r="4"><animateMotion dur="4.4s" begin="indefinite" repeatCount="indefinite"><mpath href="#architecture-path-trace-store" /></animateMotion></circle>
        <circle r="3.5"><animateMotion dur="3.2s" begin="indefinite" repeatCount="indefinite"><mpath href="#architecture-path-order-store" /></animateMotion></circle>
      </g>

      <g className="diagram-node">
        <rect className="diagram-node-card" x="48" y="76" width="174" height="96" rx="15" />
        <text className="diagram-node-kicker" x="68" y="103">EDGE / INGRESS</text>
        <text className="diagram-node-title" x="68" y="133">API Gateway</text>
        <text className="diagram-node-detail" x="68" y="153">auth · routing · limits</text>
        <circle className="diagram-status" cx="202" cy="98" r="4" />
      </g>
      <g className="diagram-node">
        <rect className="diagram-node-card" x="279" y="76" width="190" height="96" rx="15" />
        <text className="diagram-node-kicker" x="299" y="103">REQUEST / CONTEXT</text>
        <text className="diagram-node-title" x="299" y="133">Request Context</text>
        <text className="diagram-node-detail" x="299" y="153">identity · trace · policy</text>
        <circle className="diagram-status" cx="449" cy="98" r="4" />
      </g>
      <g className="diagram-node">
        <rect className="diagram-node-card" x="738" y="76" width="178" height="96" rx="15" />
        <text className="diagram-node-kicker" x="758" y="103">DOMAIN / SERVICE</text>
        <text className="diagram-node-title" x="758" y="133">Order Service</text>
        <text className="diagram-node-detail" x="758" y="153">rules · validation</text>
        <circle className="diagram-status" cx="896" cy="98" r="4" />
      </g>
      <g className="diagram-node">
        <rect className="diagram-node-card" x="48" y="350" width="174" height="96" rx="15" />
        <text className="diagram-node-kicker" x="68" y="377">ASYNC / STREAM</text>
        <text className="diagram-node-title" x="68" y="407">Event Bus</text>
        <text className="diagram-node-detail" x="68" y="427">work · retry · replay</text>
        <circle className="diagram-status" cx="202" cy="372" r="4" />
      </g>
      <g className="diagram-node">
        <rect className="diagram-node-card" x="738" y="350" width="178" height="96" rx="15" />
        <text className="diagram-node-kicker" x="758" y="377">PERSISTENCE</text>
        <text className="diagram-node-title" x="758" y="407">Data Store</text>
        <text className="diagram-node-detail" x="758" y="427">state · audit · history</text>
        <circle className="diagram-status" cx="896" cy="372" r="4" />
      </g>

      <g className="architecture-trace-core">
        <circle className="architecture-trace-ring" cx="480" cy="279" r="116" />
        <rect className="architecture-trace-card" x="383" y="216" width="194" height="126" rx="20" />
        <text className="diagram-node-kicker architecture-core-label" x="405" y="246">OBSERVABILITY / CORE</text>
        <text className="architecture-core-title" x="405" y="276">Trace +</text>
        <text className="architecture-core-title" x="405" y="299">Decision Log</text>
        <text className="diagram-node-detail" x="405" y="322">correlation · checks · outcome</text>
        <circle className="diagram-status architecture-core-status" cx="552" cy="239" r="4" />
      </g>
      <g className="architecture-live-label">
        <rect x="404" y="464" width="152" height="27" rx="13.5" />
        <circle cx="420" cy="477.5" r="3.5" />
        <text x="433" y="481">LIVE TRACE / VERIFIED</text>
      </g>
      <text className="diagram-footer" x="48" y="509">REQUEST CORRELATION ACTIVE</text>
      <text className="diagram-footer diagram-footer-right" x="912" y="509" textAnchor="end">6 SERVICES · CONTINUOUS FLOW</text>
    </svg>
  );
}
