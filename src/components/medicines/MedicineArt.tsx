import type { Medicine } from "@/lib/types";

/**
 * Generated product pack shot. Each product gets a consistent, crisp
 * illustration of its actual dosage form with its own name, strength and pack
 * count printed on the label, so the catalogue never shows broken, mismatched
 * or identical images. To use real pack photos later, render next/image in
 * MedicineCard instead of this component.
 */
export function MedicineArt({ medicine, className = "" }: { medicine: Medicine; className?: string }) {
  const { tone, form } = medicine;
  const label = packLabel(medicine);
  const gid = `bg-${medicine.slug}`;
  return (
    <svg
      viewBox="0 0 240 170"
      preserveAspectRatio="xMidYMid meet"
      className={`block h-full w-full ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={tone} stopOpacity="0.07" />
          <stop offset="1" stopColor={tone} stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect width="240" height="170" fill="#fff" />
      <rect width="240" height="170" fill={`url(#${gid})`} />
      <circle cx="206" cy="22" r="56" fill="#fff" opacity="0.6" />
      <ellipse cx="120" cy="150" rx="86" ry="7" fill="#04365f" opacity="0.09" />
      {renderForm(form, tone, label)}
    </svg>
  );
}

interface PackLabel {
  lines: string[];
  strength?: string;
  count?: string;
}

const FORM_WORDS =
  /\s(?:Tablets?|Capsules?|Softgels?|Syrup|Cream|Gel|Drops|Solution|Lotion|Inhaler|Pen|Powder|Sachets?|Strips?|Monitor|Thermometer|Bandages?)\b|\s\d|\s[–-]\s|\s\(/;

/** Derives short pack text from the product record. */
export function packLabel(m: Medicine): PackLabel {
  const strength = m.name.match(/\d[\d,.]*\s?(?:mg|mcg|IU\/ml|IU|%|g|ml)\b/i)?.[0];
  const title = m.name.split(FORM_WORDS)[0].trim();
  const lines = title.includes(" + ")
    ? title.split(" + ").map((t, i) => (i === 0 ? `${t} +` : t))
    : splitBalanced(title);
  const countMatch = m.packSize.match(/(\d+)\s*(tablets|capsules|softgels|strips|ml|g)\b/i);
  const count = countMatch ? `${countMatch[1]} ${countMatch[2][0].toUpperCase()}${countMatch[2].slice(1)}` : undefined;
  return { lines, strength, count };
}

/** Splits long multi-word titles into two lines of similar length. */
function splitBalanced(title: string): string[] {
  const words = title.split(" ");
  if (title.length <= 13 || words.length < 2) return [title];
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (diff < bestDiff) [best, bestDiff] = [i, diff];
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

const INK = "#1d3049";

/** Font size that fits `text` into `width` SVG units (Geist ≈ 0.56em per char at bold). */
function fit(text: string, width: number, max: number) {
  return Math.max(6.5, Math.min(max, width / (text.length * 0.56)));
}

function LabelText({
  label,
  x,
  y,
  width,
  max = 13,
  tone,
  anchor = "start",
}: {
  label: PackLabel;
  x: number;
  y: number;
  width: number;
  max?: number;
  tone: string;
  anchor?: "start" | "middle";
}) {
  const size = Math.min(...label.lines.map((l) => fit(l, width, max)));
  return (
    <g fontFamily="inherit" textAnchor={anchor}>
      {label.lines.map((line, i) => (
        <text key={line} x={x} y={y + i * size * 1.12} fontSize={size} fontWeight="700" fill={INK}>
          {line}
        </text>
      ))}
      {label.strength && (
        <text x={x} y={y + label.lines.length * size * 1.12 + 2} fontSize={Math.min(11, size * 0.85)} fontWeight="700" fill={tone}>
          {label.strength}
        </text>
      )}
    </g>
  );
}

function cross(cx: number, cy: number, s: number, fill: string) {
  return (
    <g fill={fill}>
      <rect x={cx - s / 6} y={cy - s / 2} width={s / 3} height={s} rx={s / 12} />
      <rect x={cx - s / 2} y={cy - s / 6} width={s} height={s / 3} rx={s / 12} />
    </g>
  );
}

function blister(x: number, y: number, cols: number, rows: number, pill: (cx: number, cy: number) => React.ReactNode) {
  const w = cols * 22 + 10;
  const h = rows * 22 + 10;
  const cells = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push(pill(x + 16 + c * 22, y + 16 + r * 22));
  return (
    <g>
      <rect x={x + 2} y={y + 3} width={w} height={h} rx="7" fill="#04365f" opacity="0.08" />
      <rect x={x} y={y} width={w} height={h} rx="7" fill="#e6ecf2" stroke="#c4cfdc" />
      <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx="5" fill="#f4f7fa" />
      {cells}
    </g>
  );
}

function carton(tone: string, label: PackLabel) {
  // Front face 46..146 x 30..140, with side and top faces for depth.
  return (
    <g transform="translate(10 8)">
      <path d="M46 30l14-10h100l-14 10z" fill={tone} opacity="0.55" />
      <path d="M146 30l14-10v110l-14 10z" fill={tone} opacity="0.8" />
      <path d="M146 30l14-10v110l-14 10z" fill="#000" opacity="0.12" />
      <rect x="46" y="30" width="100" height="110" rx="2" fill="#fff" stroke="#d3dce6" />
      <rect x="46" y="30" width="100" height="22" fill={tone} />
      {cross(58, 41, 11, "#fff")}
      <rect x="70" y="38" width="44" height="3.5" rx="1.75" fill="#fff" opacity="0.75" />
      <rect x="70" y="44" width="28" height="2.5" rx="1.25" fill="#fff" opacity="0.5" />
      <LabelText label={label} x={54} y={70} width={84} tone={tone} />
      {label.count && (
        <text x="54" y="122" fontSize="8.5" fontWeight="600" fill="#5d6e82" fontFamily="inherit">
          {label.count}
        </text>
      )}
      <rect x="46" y="130" width="100" height="10" fill={tone} opacity="0.85" />
    </g>
  );
}

function renderForm(form: Medicine["form"], tone: string, label: PackLabel) {
  switch (form) {
    case "tablet":
      return (
        <g>
          {carton(tone, label)}
          {blister(140, 90, 3, 2, (cx, cy) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="7.5" fill="#fff" stroke="#c9d3de" />
              <path d={`M${cx - 4.5} ${cy}h9`} stroke="#d3dbe4" strokeWidth="1.2" />
            </g>
          ))}
        </g>
      );
    case "capsule":
      return (
        <g>
          {carton(tone, label)}
          {blister(140, 90, 3, 2, (cx, cy) => (
            <g key={`${cx}-${cy}`} transform={`rotate(-35 ${cx} ${cy})`}>
              <rect x={cx - 8.5} y={cy - 4.2} width="17" height="8.4" rx="4.2" fill="#fff" stroke="#c9d3de" />
              <path d={`M${cx - 4.2} ${cy - 4.2}h4.2v8.4h-4.2a4.2 4.2 0 0 1 0-8.4z`} fill={tone} />
            </g>
          ))}
        </g>
      );
    case "softgel":
      return (
        <g>
          {carton(tone, label)}
          {blister(140, 90, 3, 2, (cx, cy) => (
            <g key={`${cx}-${cy}`}>
              <ellipse cx={cx} cy={cy} rx="8" ry="5.8" fill={tone} />
              <ellipse cx={cx - 2.5} cy={cy - 2} rx="2.5" ry="1.4" fill="#fff" opacity="0.55" />
            </g>
          ))}
        </g>
      );
    case "syrup":
      return (
        <g>
          <rect x="99" y="16" width="42" height="20" rx="3" fill={INK} />
          <rect x="99" y="22" width="42" height="2" fill="#fff" opacity="0.2" />
          <path d="M100 36h40v8c16 6 22 17 22 32v58a8 8 0 0 1-8 8H86a8 8 0 0 1-8-8V76c0-15 6-26 22-32z" fill={tone} />
          <path d="M100 36h40v8c16 6 22 17 22 32v58a8 8 0 0 1-8 8H86a8 8 0 0 1-8-8V76c0-15 6-26 22-32z" fill="#000" opacity="0.1" />
          <rect x="84" y="78" width="72" height="52" rx="4" fill="#fff" />
          <rect x="84" y="78" width="72" height="7" rx="3" fill={tone} opacity="0.85" />
          <LabelText label={label} x={120} y={99} width={62} max={11.5} tone={tone} anchor="middle" />
          <path d="M150 52c5 5 7 12 7 20" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        </g>
      );
    case "drops":
      return (
        <g>
          <rect x="106" y="22" width="28" height="12" rx="4" fill={INK} />
          <rect x="102" y="34" width="36" height="18" rx="5" fill={INK} opacity="0.85" />
          <rect x="88" y="50" width="64" height="88" rx="12" fill={tone} />
          <rect x="88" y="50" width="64" height="88" rx="12" fill="#000" opacity="0.08" />
          <rect x="94" y="70" width="52" height="54" rx="4" fill="#fff" />
          <LabelText label={label} x={120} y={88} width={44} max={10} tone={tone} anchor="middle" />
          <path d="M143 60c3 4 4 9 4 14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
        </g>
      );
    case "ointment":
      return (
        <g transform="rotate(-10 120 85)">
          <rect x="30" y="70" width="18" height="30" rx="3" fill={INK} />
          <path d="M48 66h12v38H48z" fill="#cfd8e3" />
          <path d="M60 60h126l12 9v32l-12 9H60z" fill="#fff" stroke="#d3dce6" />
          <path d="M186 60l12 9v32l-12 9z" fill="#e1e8f0" />
          <rect x="60" y="60" width="30" height="50" fill={tone} />
          {cross(75, 85, 13, "#fff")}
          <LabelText label={label} x={98} y={78} width={82} max={10.5} tone={tone} />
        </g>
      );
    case "inhaler":
      return (
        <g>
          <rect x="104" y="14" width="30" height="74" rx="8" fill="#dfe6ee" stroke="#c4cfdb" />
          <rect x="108" y="22" width="22" height="30" rx="3" fill="#fff" />
          <path d="M90 66h58a10 10 0 0 1 10 10v48a10 10 0 0 1-10 10H102a12 12 0 0 1-12-12z" fill={tone} />
          <path d="M56 104h40v30H64a8 8 0 0 1-8-8z" fill={tone} />
          <path d="M56 104h40v30H64a8 8 0 0 1-8-8z" fill="#000" opacity="0.14" />
          <text x="124" y="94" textAnchor="middle" fontSize={fit(label.lines.join(" "), 52, 9)} fontWeight="700" fill="#fff" fontFamily="inherit">
            {label.lines.join(" ")}
          </text>
          {label.strength && (
            <text x="124" y="106" textAnchor="middle" fontSize="8" fontWeight="600" fill="#fff" opacity="0.85" fontFamily="inherit">
              {label.strength}
            </text>
          )}
        </g>
      );
    case "sachet":
      return (
        <g>
          <path d="M70 22h100v6l-4 4 4 4v80l-4 4 4 4v8H70v-8l4-4-4-4V36l4-4-4-4z" fill={tone} />
          <path d="M70 36h100M70 120h100" stroke="#fff" strokeOpacity="0.4" strokeDasharray="3 3" />
          <rect x="82" y="50" width="76" height="58" rx="6" fill="#fff" />
          {cross(120, 64, 12, tone)}
          <LabelText label={label} x={120} y={84} width={66} max={11.5} tone={tone} anchor="middle" />
        </g>
      );
    case "device":
      return (
        <g>
          <rect x="62" y="26" width="116" height="112" rx="14" fill="#fff" stroke="#d3dce6" />
          <rect x="74" y="38" width="92" height="46" rx="6" fill={tone} />
          <path d="M80 64h18l6-14 8 26 7-18 5 6h36" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="90" cy="110" r="9" fill={tone} opacity="0.18" />
          <circle cx="90" cy="110" r="5" fill={tone} />
          <text x="106" y="108" fontSize={fit(label.lines.join(" "), 64, 10)} fontWeight="700" fill={INK} fontFamily="inherit">
            {label.lines.join(" ")}
          </text>
          <rect x="106" y="114" width="40" height="3.5" rx="1.75" fill={INK} opacity="0.2" />
        </g>
      );
    case "bandage":
      return (
        <g>
          <g transform="rotate(-20 120 85)">
            <rect x="52" y="68" width="136" height="34" rx="17" fill={tone} />
            <rect x="100" y="70" width="40" height="30" rx="4" fill="#fbeee0" />
            {[62, 74, 160, 172].map((x) => (
              <circle key={x} cx={x} cy="85" r="2" fill="#000" opacity="0.15" />
            ))}
          </g>
          <g transform="rotate(25 120 85)">
            <rect x="62" y="70" width="116" height="30" rx="15" fill={tone} opacity="0.75" />
            <rect x="104" y="72" width="32" height="26" rx="4" fill="#fbeee0" />
          </g>
        </g>
      );
    case "injection":
      return (
        <g transform="rotate(-18 120 85)">
          <rect x="30" y="72" width="26" height="26" rx="5" fill={INK} />
          <rect x="56" y="68" width="122" height="34" rx="9" fill="#fff" stroke="#d3dce6" />
          <rect x="56" y="68" width="38" height="34" rx="7" fill={tone} />
          <text x="100" y="83" fontSize={fit(label.lines.join(" "), 72, 9)} fontWeight="700" fill={INK} fontFamily="inherit">
            {label.lines.join(" ")}
          </text>
          {label.strength && (
            <text x="100" y="94" fontSize="7.5" fontWeight="600" fill={tone} fontFamily="inherit">
              {label.strength}
            </text>
          )}
          <rect x="178" y="77" width="16" height="16" rx="3" fill="#cfd8e3" />
          <rect x="194" y="83" width="10" height="4" rx="2" fill="#9aa8b8" />
        </g>
      );
  }
}
