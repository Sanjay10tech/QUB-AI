"use client";

import { useCtaNetwork } from "./useCtaNetwork";

const branches = [
  "M0 112 C195 112 270 188 412 278",
  "M0 350 C190 350 278 350 412 350",
  "M0 588 C195 588 270 512 412 422",
  "M1200 112 C1005 112 930 188 788 278",
  "M1200 350 C1010 350 922 350 788 350",
  "M1200 588 C1005 588 930 512 788 422",
];

export function CtaNetwork() {
  const networkRef = useCtaNetwork();

  return (
    <svg
      ref={networkRef}
      className="cta-network absolute inset-0 z-0 h-full w-full"
      data-running="false"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="cta-network-glow">
          <stop stopColor="#4ade80" stopOpacity=".2" />
          <stop offset=".5" stopColor="#16a34a" stopOpacity=".07" />
          <stop offset="1" stopColor="#16a34a" stopOpacity="0" />
        </radialGradient>
        <filter id="cta-network-blur" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="cta-network-line" x1="0" y1="350" x2="1200" y2="350" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4ade80" stopOpacity=".12" />
          <stop offset=".5" stopColor="#8affad" stopOpacity=".8" />
          <stop offset="1" stopColor="#4ade80" stopOpacity=".12" />
        </linearGradient>
      </defs>

      <ellipse className="cta-network-halo" cx="600" cy="350" rx="320" ry="280" fill="url(#cta-network-glow)" />

      <g className="cta-network-branches" fill="none" strokeLinecap="round">
        {branches.map((path, index) => (
          <g key={path}>
            <path d={path} className="cta-branch-base" />
            <path id={`cta-branch-${index}`} d={path} className="cta-branch-flow" />
            <circle className="cta-network-particle" r={index % 2 === 0 ? 3.4 : 2.8} filter="url(#cta-network-blur)">
              <animateMotion dur={`${3.4 + (index % 3) * 0.65}s`} begin="indefinite" repeatCount="indefinite" rotate="auto">
                <mpath href={`#cta-branch-${index}`} />
              </animateMotion>
            </circle>
          </g>
        ))}
      </g>

      <g className="cta-network-outer-nodes" filter="url(#cta-network-blur)">
        {[0, 1, 2, 3, 4, 5].map((node) => {
          const x = node < 3 ? 0 : 1200;
          const y = [112, 350, 588][node % 3];
          return <circle key={node} className="cta-network-node" style={{ animationDelay: `${node * 0.28}s` }} cx={x} cy={y} r="5" />;
        })}
        {[0, 1, 2, 3, 4, 5].map((node) => {
          const x = node < 3 ? 412 : 788;
          const y = [278, 350, 422][node % 3];
          return <circle key={`inner-${node}`} className="cta-network-node cta-network-node-inner" style={{ animationDelay: `${node * 0.2}s` }} cx={x} cy={y} r="4" />;
        })}
      </g>

      <g className="cta-network-center">
        <circle className="cta-network-center-halo" cx="600" cy="350" r="224" fill="url(#cta-network-glow)" />
        <g className="cta-network-ring cta-network-ring-slow"><circle cx="600" cy="350" r="198" /></g>
        <g className="cta-network-ring cta-network-ring-mid"><circle cx="600" cy="350" r="157" /></g>
        <g className="cta-network-ring cta-network-ring-fast"><circle cx="600" cy="350" r="112" /></g>
        <circle className="cta-network-core" cx="600" cy="350" r="72" />
        <circle className="cta-network-core-inner" cx="600" cy="350" r="46" />
        <path className="cta-network-core-mark" d="M600 328v44M578 350h44M584 334l32 32m0-32-32 32" />
        <circle className="cta-network-core-dot" cx="600" cy="350" r="7" />
      </g>
    </svg>
  );
}
