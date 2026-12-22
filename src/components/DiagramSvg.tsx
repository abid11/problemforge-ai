import type { DiagramSpec } from '../types/worksheet.ts';

interface DiagramSvgProps {
  spec: DiagramSpec;
}

export function DiagramSvg({ spec }: DiagramSvgProps) {
  switch (spec.kind) {
    case 'right_triangle': {
      return (
        <svg
          viewBox="0 0 220 140"
          className="w-48 h-32 text-slate-800 shrink-0"
          role="img"
          aria-label="Right-angled triangle diagram"
        >
          <polygon
            points="40,112 180,112 40,26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <polyline points="40,98 54,98 54,112" fill="none" stroke="currentColor" strokeWidth="1.25" />
          {spec.angleLabel && (
            <>
              <path d="M 152 112 A 28 28 0 0 0 156 97" fill="none" stroke="#1e40af" strokeWidth="1.5" />
              <text x="140" y="104" textAnchor="end" className="fill-blue-800 text-[11px] font-mono">
                {spec.angleLabel}
              </text>
            </>
          )}
          {spec.aLabel && (
            <text x="32" y="72" textAnchor="end" className="fill-slate-800 text-[11px] font-mono">
              {spec.aLabel}
            </text>
          )}
          {spec.bLabel && (
            <text x="110" y="129" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">
              {spec.bLabel}
            </text>
          )}
          {spec.cLabel && (
            <text x="122" y="62" textAnchor="start" className="fill-slate-800 text-[11px] font-mono">
              {spec.cLabel}
            </text>
          )}
        </svg>
      );
    }

    case 'rectangle_or_trapezium': {
      if (spec.shape === 'rectangle') {
        return (
          <svg viewBox="0 0 220 120" className="w-48 h-28 text-slate-800 shrink-0" role="img" aria-label="Rectangle diagram">
            <rect x="36" y="22" width="140" height="68" fill="none" stroke="currentColor" strokeWidth="1.75" />
            <text x="106" y="108" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">
              {spec.labels[0]}
            </text>
            <text x="184" y="59" textAnchor="start" className="fill-slate-800 text-[11px] font-mono">
              {spec.labels[1]}
            </text>
          </svg>
        );
      }
      if (spec.shape === 'trapezium') {
        return (
          <svg viewBox="0 0 220 125" className="w-48 h-28 text-slate-800 shrink-0" role="img" aria-label="Trapezium diagram">
            <polygon
              points="60,26 152,26 184,94 32,94"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <line x1="60" y1="26" x2="60" y2="94" stroke="#64748b" strokeWidth="1.25" strokeDasharray="3 3" />
            <polyline points="60,84 70,84 70,94" fill="none" stroke="#64748b" strokeWidth="1" />
            <text x="106" y="18" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">
              {spec.labels[0]}
            </text>
            <text x="108" y="112" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">
              {spec.labels[1]}
            </text>
            <text x="66" y="64" textAnchor="start" className="fill-slate-700 text-[11px] font-mono">
              {spec.labels[2]}
            </text>
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 180 125" className="w-40 h-28 text-slate-800 shrink-0" role="img" aria-label="Circle diagram">
          <circle cx="90" cy="62" r="44" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="90" cy="62" r="2.2" fill="currentColor" />
          <line x1="90" y1="62" x2="134" y2="62" stroke="#1e40af" strokeWidth="1.5" />
          <text x="112" y="55" textAnchor="middle" className="fill-blue-800 text-[11px] font-mono">
            {spec.labels[0]}
          </text>
        </svg>
      );
    }

    case 'prism_or_cylinder': {
      if (spec.shape === 'cuboid') {
        return (
          <svg viewBox="0 0 220 130" className="w-48 h-28 text-slate-800 shrink-0" role="img" aria-label="Cuboid diagram">
            <rect x="34" y="42" width="110" height="62" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <polygon points="34,42 66,18 176,18 144,42" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <polygon points="144,42 176,18 176,80 144,104" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <text x="89" y="120" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">
              {spec.labels[0]}
            </text>
            <text x="166" y="102" textAnchor="start" className="fill-slate-800 text-[11px] font-mono">
              {spec.labels[1]}
            </text>
            <text x="28" y="76" textAnchor="end" className="fill-slate-800 text-[11px] font-mono">
              {spec.labels[2]}
            </text>
          </svg>
        );
      }
      if (spec.shape === 'triangular_prism') {
        return (
          <svg viewBox="0 0 220 130" className="w-48 h-28 text-slate-800 shrink-0" role="img" aria-label="Triangular prism diagram">
            <polygon points="30,100 100,100 65,36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <line x1="65" y1="36" x2="148" y2="20" stroke="currentColor" strokeWidth="1.6" />
            <line x1="100" y1="100" x2="183" y2="84" stroke="currentColor" strokeWidth="1.6" />
            <line x1="148" y1="20" x2="183" y2="84" stroke="currentColor" strokeWidth="1.6" />
            <line x1="65" y1="36" x2="65" y2="100" stroke="#64748b" strokeWidth="1.1" strokeDasharray="3 3" />
            <text x="65" y="116" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">
              {spec.labels[0]}
            </text>
            <text x="60" y="76" textAnchor="end" className="fill-slate-700 text-[10px] font-mono">
              {spec.labels[1]}
            </text>
            <text x="150" y="104" textAnchor="start" className="fill-slate-800 text-[11px] font-mono">
              {spec.labels[2]}
            </text>
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 180 130" className="w-40 h-28 text-slate-800 shrink-0" role="img" aria-label="Cylinder diagram">
          <ellipse cx="86" cy="28" rx="40" ry="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M 46 28 L 46 96 A 40 12 0 0 0 126 96 L 126 28" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <line x1="86" y1="28" x2="126" y2="28" stroke="#1e40af" strokeWidth="1.3" />
          <text x="106" y="22" textAnchor="middle" className="fill-blue-800 text-[10px] font-mono">
            {spec.labels[0]}
          </text>
          <text x="134" y="66" textAnchor="start" className="fill-slate-800 text-[11px] font-mono">
            {spec.labels[1]}
          </text>
        </svg>
      );
    }

    case 'coordinate_line': {
      const { x1, y1, x2, y2 } = spec;
      const minX = Math.min(0, x1, x2) - 1;
      const maxX = Math.max(5, x1, x2) + 1;
      const minY = Math.min(0, y1, y2) - 1;
      const maxY = Math.max(5, y1, y2) + 1;
      const pad = 22;
      const size = 140;
      const toSvgX = (x: number) => pad + ((x - minX) / (maxX - minX)) * (size - 2 * pad);
      const toSvgY = (y: number) => size - pad - ((y - minY) / (maxY - minY)) * (size - 2 * pad);
      const sx1 = toSvgX(x1);
      const sy1 = toSvgY(y1);
      const sx2 = toSvgX(x2);
      const sy2 = toSvgY(y2);
      const ox = toSvgX(0);
      const oy = toSvgY(0);

      return (
        <svg viewBox="0 0 180 140" className="w-44 h-32 text-slate-800 shrink-0" role="img" aria-label="Coordinate plane line segment">
          <line x1={pad - 6} y1={oy} x2={size - pad + 10} y2={oy} stroke="#94a3b8" strokeWidth="1" />
          <line x1={ox} y1={size - pad + 6} x2={ox} y2={pad - 10} stroke="#94a3b8" strokeWidth="1" />
          <line x1={sx1} y1={sy1} x2={sx2} y2={sy2} stroke="#1e40af" strokeWidth="1.75" />
          <circle cx={sx1} cy={sy1} r="3" fill="#0f172a" />
          <circle cx={sx2} cy={sy2} r="3" fill="#0f172a" />
          <text x={sx1 + 5} y={sy1 + 11} className="fill-slate-800 text-[9px] font-mono">
            ({x1},{y1})
          </text>
          <text x={sx2 + 5} y={sy2 - 4} className="fill-slate-800 text-[9px] font-mono">
            ({x2},{y2})
          </text>
        </svg>
      );
    }

    case 'parabola': {
      const { r1, r2, a } = spec;
      const mid = (r1 + r2) / 2;
      const span = Math.max(4, Math.abs(r2 - r1) + 2.5);
      const minX = mid - span;
      const maxX = mid + span;
      const f = (x: number) => a * (x - r1) * (x - r2);
      const vertexY = f(mid);
      const edgeY = f(maxX);
      const minY = Math.min(-2, vertexY - 2);
      const maxY = Math.max(4, edgeY);
      const w = 180;
      const h = 130;
      const pad = 20;
      const toX = (x: number) => pad + ((x - minX) / (maxX - minX)) * (w - 2 * pad);
      const toY = (y: number) => h - pad - ((y - minY) / (maxY - minY)) * (h - 2 * pad);
      const axisY = Math.min(h - pad, Math.max(pad, toY(0)));
      const axisX = Math.min(w - pad, Math.max(pad, toX(0)));
      const pts: string[] = [];
      for (let i = 0; i <= 28; i += 1) {
        const x = minX + (i / 28) * (maxX - minX);
        const y = Math.min(maxY, Math.max(minY, f(x)));
        pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
      }
      return (
        <svg viewBox="0 0 180 130" className="w-44 h-30 text-slate-800 shrink-0" role="img" aria-label="Quadratic parabola graph">
          <line x1={pad - 6} y1={axisY} x2={w - pad + 6} y2={axisY} stroke="#94a3b8" strokeWidth="1" />
          <line x1={axisX} y1={pad - 6} x2={axisX} y2={h - pad + 6} stroke="#94a3b8" strokeWidth="1" />
          <polyline points={pts.join(' ')} fill="none" stroke="#1e40af" strokeWidth="1.75" />
          <circle cx={toX(r1)} cy={axisY} r="2.8" fill="#0f172a" />
          <circle cx={toX(r2)} cy={axisY} r="2.8" fill="#0f172a" />
          <text x="90" y="14" textAnchor="middle" className="fill-slate-600 text-[9px] font-mono">
            y = {spec.equationLabel}
          </text>
        </svg>
      );
    }

    case 'kinematics_graph': {
      const { u, v, t, mode } = spec;
      const w = 190;
      const h = 130;
      const padL = 34;
      const padR = 16;
      const padT = 18;
      const padB = 26;
      const maxY = Math.max(u, v, 1);
      const toX = (sec: number) => padL + (sec / Math.max(1, t)) * (w - padL - padR);
      const toY = (val: number) => h - padB - (val / maxY) * (h - padT - padB);
      return (
        <svg viewBox="0 0 190 130" className="w-48 h-30 text-slate-800 shrink-0" role="img" aria-label="Kinematics motion graph">
          <line x1={padL} y1={padT - 4} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
          <line x1={padL} y1={h - padB} x2={w - padR + 4} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
          <line x1={toX(0)} y1={toY(u)} x2={toX(t)} y2={toY(v)} stroke="#1e40af" strokeWidth="2" />
          <circle cx={toX(0)} cy={toY(u)} r="2.8" fill="#0f172a" />
          <circle cx={toX(t)} cy={toY(v)} r="2.8" fill="#0f172a" />
          <text x={padL - 5} y={toY(u) + 3} textAnchor="end" className="fill-slate-700 text-[9px] font-mono">
            {u}
          </text>
          <text x={padL - 5} y={toY(v) + 3} textAnchor="end" className="fill-slate-700 text-[9px] font-mono">
            {v}
          </text>
          <text x={toX(t)} y={h - padB + 13} textAnchor="middle" className="fill-slate-700 text-[9px] font-mono">
            {t}s
          </text>
          <text x="108" y="13" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">
            {mode === 'velocity_time' ? 'v (m/s) vs t' : 'd (m) vs t'}
          </text>
        </svg>
      );
    }

    case 'probability_bag': {
      return (
        <svg viewBox="0 0 180 120" className="w-44 h-28 text-slate-800 shrink-0" role="img" aria-label="Probability sample bag">
          <path
            d="M 52 24 L 128 24 L 138 96 Q 138 108 124 108 L 56 108 Q 42 108 42 96 Z"
            fill="#f8fafc"
            stroke="#334155"
            strokeWidth="1.5"
          />
          {spec.counts.map((item, idx) => (
            <g key={item.label} transform={`translate(58, ${44 + idx * 20})`}>
              <circle cx="0" cy="0" r="6" fill={item.color} />
              <text x="13" y="4" className="fill-slate-800 text-[10px] font-mono">
                {item.count} {item.label}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    case 'energy_ramp': {
      return (
        <svg viewBox="0 0 210 120" className="w-48 h-28 text-slate-800 shrink-0" role="img" aria-label="Energy conservation ramp diagram">
          <path d="M 28 30 Q 75 94 186 94" fill="none" stroke="#334155" strokeWidth="1.75" />
          <line x1="28" y1="30" x2="28" y2="94" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="24" y1="94" x2="190" y2="94" stroke="#94a3b8" strokeWidth="1.1" />
          <circle cx="34" cy="28" r="7" fill="#1e40af" />
          <text x="18" y="64" textAnchor="end" className="fill-slate-700 text-[9px] font-mono">
            {spec.heightLabel}
          </text>
          <text x="46" y="24" className="fill-blue-800 text-[9px] font-mono">
            {spec.massLabel}
          </text>
          <text x="150" y="84" textAnchor="middle" className="fill-slate-800 text-[9px] font-mono">
            {spec.speedLabel}
          </text>
        </svg>
      );
    }

    case 'free_body': {
      return (
        <svg viewBox="0 0 240 100" className="w-52 h-22 text-slate-800 shrink-0" role="img" aria-label="Force free-body diagram">
          <line x1="16" y1="74" x2="224" y2="74" stroke="#94a3b8" strokeWidth="1.25" />
          <rect x="86" y="34" width="68" height="40" fill="#f8fafc" stroke="currentColor" strokeWidth="1.6" />
          <text x="120" y="58" textAnchor="middle" className="fill-slate-900 text-[11px] font-mono">
            {spec.massLabel}
          </text>
          <line x1="154" y1="54" x2="210" y2="54" stroke="#1e40af" strokeWidth="1.8" />
          <polygon points="210,54 202,49 202,59" fill="#1e40af" />
          <text x="184" y="44" textAnchor="middle" className="fill-blue-800 text-[10px] font-mono">
            {spec.forceRightLabel}
          </text>
          {spec.forceLeftLabel && (
            <>
              <line x1="86" y1="54" x2="30" y2="54" stroke="#b91c1c" strokeWidth="1.6" />
              <polygon points="30,54 38,49 38,59" fill="#b91c1c" />
              <text x="56" y="44" textAnchor="middle" className="fill-red-700 text-[10px] font-mono">
                {spec.forceLeftLabel}
              </text>
            </>
          )}
        </svg>
      );
    }

    case 'circuit': {
      return (
        <svg viewBox="0 0 230 125" className="w-52 h-28 text-slate-800 shrink-0" role="img" aria-label="Electrical circuit diagram">
          <polyline
            points="40,48 40,22 190,22 190,98 40,98 40,68"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1="30" y1="48" x2="50" y2="48" stroke="currentColor" strokeWidth="2" />
          <line x1="34" y1="56" x2="46" y2="56" stroke="currentColor" strokeWidth="1.5" />
          <line x1="30" y1="62" x2="50" y2="62" stroke="currentColor" strokeWidth="2" />
          <line x1="34" y1="68" x2="46" y2="68" stroke="currentColor" strokeWidth="1.5" />
          <text x="24" y="61" textAnchor="end" className="fill-blue-800 text-[10px] font-mono">
            {spec.voltageLabel}
          </text>

          {spec.topology === 'single' && (
            <>
              <rect x="92" y="13" width="52" height="18" fill="#ffffff" stroke="currentColor" strokeWidth="1.5" />
              <text x="118" y="46" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono">
                {spec.resistorLabels[0]}
              </text>
            </>
          )}

          {spec.topology === 'series' && (
            <>
              <rect x="64" y="13" width="44" height="18" fill="#ffffff" stroke="currentColor" strokeWidth="1.5" />
              <text x="86" y="44" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono">
                {spec.resistorLabels[0]}
              </text>
              <rect x="128" y="13" width="44" height="18" fill="#ffffff" stroke="currentColor" strokeWidth="1.5" />
              <text x="150" y="44" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono">
                {spec.resistorLabels[1]}
              </text>
            </>
          )}

          {spec.topology === 'parallel' && (
            <>
              <line x1="80" y1="22" x2="80" y2="60" stroke="currentColor" strokeWidth="1.5" />
              <line x1="80" y1="60" x2="160" y2="60" stroke="currentColor" strokeWidth="1.5" />
              <line x1="160" y1="60" x2="160" y2="22" stroke="currentColor" strokeWidth="1.5" />
              <rect x="98" y="13" width="44" height="18" fill="#ffffff" stroke="currentColor" strokeWidth="1.5" />
              <text x="120" y="44" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono">
                {spec.resistorLabels[0]}
              </text>
              <rect x="98" y="51" width="44" height="18" fill="#ffffff" stroke="currentColor" strokeWidth="1.5" />
              <text x="120" y="83" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono">
                {spec.resistorLabels[1]}
              </text>
            </>
          )}
        </svg>
      );
    }

    case 'bohr_atom': {
      const cx = 80;
      const cy = 65;
      return (
        <svg viewBox="0 0 160 130" className="w-40 h-30 text-slate-800 shrink-0" role="img" aria-label="Bohr atomic shell model">
          <circle cx={cx} cy={cy} r="14" fill="#eff6ff" stroke="#1e40af" strokeWidth="1.5" />
          <text x={cx} y={cy + 3.5} textAnchor="middle" className="fill-blue-900 text-[10px] font-mono font-bold">
            {spec.symbol}
          </text>
          {spec.shells.map((eCount, sIdx) => {
            const radius = 26 + sIdx * 13;
            const dots = Array.from({ length: eCount }).map((_, dIdx) => {
              const ang = (2 * Math.PI * dIdx) / eCount - Math.PI / 2;
              return {
                x: cx + radius * Math.cos(ang),
                y: cy + radius * Math.sin(ang),
              };
            });
            return (
              <g key={sIdx}>
                <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#94a3b8" strokeWidth="1" />
                {dots.map((pt, dIdx) => (
                  <circle key={dIdx} cx={pt.x} cy={pt.y} r="2.4" fill="#0f172a" />
                ))}
              </g>
            );
          })}
          <text x="80" y="124" textAnchor="middle" className="fill-slate-600 text-[9px] font-mono">
            p⁺:{spec.protons} · n⁰:{spec.neutrons}
          </text>
        </svg>
      );
    }

    case 'punnett_square': {
      return (
        <svg viewBox="0 0 160 130" className="w-40 h-28 text-slate-800 shrink-0" role="img" aria-label="Punnett square grid">
          <rect x="44" y="34" width="90" height="80" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="89" y1="34" x2="89" y2="114" stroke="currentColor" strokeWidth="1.2" />
          <line x1="44" y1="74" x2="134" y2="74" stroke="currentColor" strokeWidth="1.2" />
          <text x="66" y="25" textAnchor="middle" className="fill-blue-800 text-[12px] font-mono font-bold">
            {spec.parent1[0]}
          </text>
          <text x="112" y="25" textAnchor="middle" className="fill-blue-800 text-[12px] font-mono font-bold">
            {spec.parent1[1]}
          </text>
          <text x="30" y="58" textAnchor="middle" className="fill-blue-800 text-[12px] font-mono font-bold">
            {spec.parent2[0]}
          </text>
          <text x="30" y="98" textAnchor="middle" className="fill-blue-800 text-[12px] font-mono font-bold">
            {spec.parent2[1]}
          </text>
        </svg>
      );
    }

    case 'trophic_pyramid': {
      const count = spec.levels.length;
      return (
        <svg viewBox="0 0 210 125" className="w-48 h-28 text-slate-800 shrink-0" role="img" aria-label="Ecological trophic energy pyramid">
          {spec.levels.map((lvl, idx) => {
            const width = 66 + idx * 36;
            const x = 105 - width / 2;
            const y = 14 + idx * (96 / count);
            const h = 96 / count - 4;
            return (
              <g key={lvl.name}>
                <rect x={x} y={y} width={width} height={h} fill="#f8fafc" stroke="currentColor" strokeWidth="1.3" />
                <text x="105" y={y + h / 2 + 3} textAnchor="middle" className="fill-slate-800 text-[9px] font-mono">
                  {lvl.name}: {lvl.energyLabel}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'logic_gate': {
      return (
        <svg viewBox="0 0 210 110" className="w-48 h-24 text-slate-800 shrink-0" role="img" aria-label={`${spec.gate} logic gate diagram`}>
          <line x1="28" y1="36" x2="72" y2="36" stroke="currentColor" strokeWidth="1.6" />
          <line x1="28" y1="74" x2="72" y2="74" stroke="currentColor" strokeWidth="1.6" />
          <line x1="138" y1="55" x2="182" y2="55" stroke="currentColor" strokeWidth="1.6" />
          <text x="20" y="40" textAnchor="end" className="fill-blue-800 text-[11px] font-mono">
            A={spec.inputA}
          </text>
          <text x="20" y="78" textAnchor="end" className="fill-blue-800 text-[11px] font-mono">
            B={spec.inputB}
          </text>
          <text x="188" y="59" textAnchor="start" className="fill-slate-900 text-[11px] font-mono font-bold">
            Q
          </text>
          {spec.gate === 'AND' || spec.gate === 'NAND' ? (
            <>
              <path
                d="M 72 24 L 106 24 A 31 31 0 0 1 106 86 L 72 86 Z"
                fill="#ffffff"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              {spec.gate === 'NAND' && (
                <circle cx="141" cy="55" r="4" fill="#ffffff" stroke="currentColor" strokeWidth="1.5" />
              )}
            </>
          ) : (
            <>
              {spec.gate === 'XOR' && (
                <path d="M 62 24 Q 76 55 62 86" fill="none" stroke="currentColor" strokeWidth="1.6" />
              )}
              <path
                d="M 70 24 Q 84 55 70 86 Q 116 86 138 55 Q 116 24 70 24 Z"
                fill="#ffffff"
                stroke="currentColor"
                strokeWidth="1.75"
              />
            </>
          )}
          <text x="103" y="59" textAnchor="middle" className="fill-slate-700 text-[9px] font-mono font-semibold">
            {spec.gate}
          </text>
        </svg>
      );
    }
  }
}
