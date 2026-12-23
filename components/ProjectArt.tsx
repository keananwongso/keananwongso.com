import type { Project } from "@/lib/content";

function Sun({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="10" fill="var(--sunset)" stroke="none" />;
}

function Nuansa() {
  return (
    <>
      {Array.from({ length: 37 }, (_, i) => (
        <path
          key={i}
          opacity={0.8 - i * 0.012}
          d={`M54 ${145 + i}
            C99 ${139 + i} ${109 + i} ${52 + i * 4} ${151 + i} ${52 + i * 4}
            S${203 + i} ${148 + i} ${250 + i} ${110 + i * 2}
            Q${292 + i} ${76 + i * 3} 346 ${145 + i}`}
        />
      ))}
      <Sun x={249} y={67} />
    </>
  );
}

function BizChup() {
  return (
    <>
      {["", "translate(400 0) scale(-1 1)"].map((transform) => (
        <g key={transform} transform={transform}>
          {Array.from({ length: 21 }, (_, i) => (
            <path
              key={i}
              opacity={0.36 + i * 0.023}
              d={`M54 ${94 + i * 3}
                C108 ${-4 + i * 4} 153 ${53 + i * 2} 200 125
                S292 ${254 - i * 4} 346 ${156 - i * 3}`}
            />
          ))}
        </g>
      ))}
      <Sun x={200} y={125} />
    </>
  );
}

function Kavi() {
  return (
    <>
      <g transform="translate(200 125) rotate(-12) scale(1 .64)">
        {Array.from({ length: 48 }, (_, i) => (
          <ellipse
            key={i}
            transform={`rotate(${i * 7.5})`}
            cx="72"
            rx="47"
            ry={86 + 26 * Math.sin((i * Math.PI) / 8)}
            opacity={0.55 + 0.2 * Math.cos((i * Math.PI) / 8)}
          />
        ))}
      </g>
      <Sun x={200} y={125} />
    </>
  );
}

function Fermata() {
  return (
    <>
      {Array.from({ length: 29 }, (_, i) => {
        const radius = 52 + i * 3;
        return (
          <g key={i}>
            <path
              opacity={0.84 - i * 0.016}
              d={`M${200 - radius} 143a${radius} ${42 + i * 2} 0 0 1 ${radius * 2} 0`}
            />
            <path
              opacity={0.42 - i * 0.01}
              d={`M${200 - radius} 151q${radius} ${28 + i * 2.5} ${radius * 2} 0`}
            />
          </g>
        );
      })}
      <Sun x={200} y={130} />
    </>
  );
}

const illustrations = { nuansa: Nuansa, bizchup: BizChup, kavi: Kavi, fermata: Fermata };

export default function ProjectArt({ cover }: { cover: NonNullable<Project["cover"]> }) {
  const Illustration = illustrations[cover];
  return (
    <div className="art" aria-hidden="true">
      <svg viewBox="0 0 400 250" fill="none" stroke="currentColor" strokeWidth=".85" strokeLinecap="round">
        <Illustration />
      </svg>
    </div>
  );
}
