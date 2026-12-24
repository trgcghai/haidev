import { Snowflake } from "lucide-react";
import styles from "./christmas.module.css";

const yarn = {
  g: "#386a58",
  s: "#72947a",
  r: "#ab4850",
  b: "#773940",
  w: "#efe5d2",
  a: "#cda96a",
};

// Each cell is one knit stitch. Combine stitches by yarn so the artwork stays lightweight.
function Knit({ chart }: { chart: string[] }) {
  return Object.entries(yarn).map(([color, fill]) => {
    const stitches: string[] = [];
    chart.forEach((row, y) => {
      Array.from(row).forEach((cell, x) => {
        if (cell === color) {
          stitches.push(`M${2 * x} ${2 * y}l.92.52v1.35l-.92-.53Z`);
          stitches.push(`M${2 * x + 1.92} ${2 * y}l-.92.52v1.35l.92-.53Z`);
        }
      });
    });
    return stitches.length ? (
      <path key={color} fill={fill} d={stitches.join("")} />
    ) : null;
  });
}

const fir = [
  ".........a.........",
  "........aaa........",
  ".........a.........",
  ".........g.........",
  "........sgg........",
  ".......sgggg.......",
  "........gagg.......",
  ".......ssgggg......",
  "......ssgrgggg.....",
  ".....ssgggggggg....",
  ".......sggggg......",
  "......ssggaggg.....",
  ".....ssgggggggg....",
  "....ssgrggggsggg...",
  "...ssgggggaggsggg..",
  ".....ssgggggggg....",
  "....ssggaggggrgg...",
  "...ssgggggggggggg..",
  "..ssgrgggggagggggg.",
  ".ssgggggggggggggggg",
  ".........bb........",
  ".......aaaaaa......",
  ".......rrrrrr......",
  "........bbbb.......",
];

const cap = [
  "........rrrrr.......",
  "......rrrrrrrrr.....",
  ".....rrrrrrrrrrr....",
  "....rrrrrrrrbbrrr...",
  "...rrrrrrrrbb..rrr..",
  "...rrrrrrrrb....rr..",
  "..rrrrrrrrrb....www.",
  "..rrrwrrrwrr...wwwww",
  ".rrrwwwrwwwrr...www.",
  ".rrrrwrrrwrrrb......",
  "rrrrrrrrrrrrrbb.....",
  "wwwwwwwwwwwwwww.....",
  "wawwwawwwawwwaw.....",
  "wwwwwwwwwwwwwww.....",
];

const border = [
  "........................",
  "....g...........r.......",
  "...gsg.........rwr......",
  "..gsgsg.......rwawr.....",
  ".gsgagsg.....rwawawr....",
  "..gsgsg.......rwawr.....",
  "...gsg.........rwr......",
  "....g...........r.......",
];

export function ChristmasLogoHat() {
  if (process.env.CHRISTMAS_DECORATIONS === "off") return null;
  return (
    <svg
      aria-hidden="true"
      className={styles.hat}
      viewBox="0 0 40 28"
      focusable="false"
    >
      <Knit chart={cap} />
    </svg>
  );
}

export function ChristmasOverlay() {
  if (process.env.CHRISTMAS_DECORATIONS === "off") return null;

  return (
    <div
      className={`container mx-auto max-w-7xl ${styles.overlay}`}
      aria-hidden="true"
    >
      <svg className={styles.trim} width="100%" height="20" focusable="false">
        <defs>
          <pattern
            id="christmas-knit-border"
            width="48"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <Knit chart={border} />
            <path
              d="M0 18h48"
              stroke="#9e8156"
              strokeDasharray="3 3"
              opacity=".55"
            />
          </pattern>
        </defs>
        <rect width="100%" height="20" fill="url(#christmas-knit-border)" />
      </svg>
      <svg className={styles.tree} viewBox="0 0 38 48" focusable="false">
        <Knit chart={fir} />
      </svg>
      <div className={styles.snow}>
        {Array.from({ length: 28 }, (_, i) => (
          <Snowflake
            key={i}
            className={styles.flake}
            size={12 + (i % 4) * 2}
            strokeWidth={1.6}
            style={{
              left: `${(i * 37 + 3) % 100}%`,
              animationDelay: `-${(i * 7) % 19}s`,
              animationDuration: `${13 + (i % 7)}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
