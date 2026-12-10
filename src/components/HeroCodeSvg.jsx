import { useEffect, useState } from "react";

const CODE_LINES = [
  {
    num: 1,
    tokens: [
      { text: "const", className: "text-[#38BDF8]" },
      { text: " developer ", className: "text-white" },
      { text: "= {", className: "text-white" },
    ],
  },
  {
    num: 2,
    tokens: [
      { text: "  name", className: "text-[#94A3B8]" },
      { text: ": ", className: "text-white" },
      { text: "'Md. Salman Farsi'", className: "text-Green" },
      { text: ",", className: "text-white" },
    ],
  },
  {
    num: 3,
    tokens: [
      { text: "  role", className: "text-[#94A3B8]" },
      { text: ": ", className: "text-white" },
      { text: "'Full-Stack MERN Dev'", className: "text-Green" },
      { text: ",", className: "text-white" },
    ],
  },
  {
    num: 4,
    tokens: [
      { text: "  stack", className: "text-[#94A3B8]" },
      { text: ": ", className: "text-white" },
      { text: "[", className: "text-white" },
      { text: "'MongoDB'", className: "text-Green" },
      { text: ", ", className: "text-white" },
      { text: "'Express'", className: "text-Green" },
      { text: ",", className: "text-white" },
    ],
  },
  {
    num: 5,
    tokens: [
      { text: "          ", className: "text-white" },
      { text: "'React'", className: "text-Green" },
      { text: ", ", className: "text-white" },
      { text: "'Node.js'", className: "text-Green" },
      { text: "],", className: "text-white" },
    ],
  },
  {
    num: 6,
    tokens: [
      { text: "  loves", className: "text-[#94A3B8]" },
      { text: ": ", className: "text-white" },
      { text: "'clean code & coffee'", className: "text-Green" },
      { text: ",", className: "text-white" },
    ],
  },
  {
    num: 7,
    tokens: [
      { text: "  hire", className: "text-[#94A3B8]" },
      { text: ": ", className: "text-white" },
      { text: "() => ", className: "text-white" },
      { text: "true", className: "text-[#38BDF8]" },
    ],
  },
  {
    num: 8,
    tokens: [{ text: "};", className: "text-white" }],
  },
];

const LINE_META = (() => {
  let offset = 0;
  return CODE_LINES.map((line) => {
    const length = line.tokens.reduce((sum, token) => sum + token.text.length, 0);
    const entry = { ...line, start: offset, end: offset + length, length };
    offset += length;
    return entry;
  });
})();

const TOTAL_CHARS = LINE_META[LINE_META.length - 1].end;

const HeroCodeSvg = () => {
  const [typedChars, setTypedChars] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= TOTAL_CHARS) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  const isComplete = typedChars >= TOTAL_CHARS;
  const activeLineNum = isComplete
    ? LINE_META.length
    : (LINE_META.find((l) => typedChars <= l.end)?.num ?? LINE_META.length);

  return (
    <div className="relative w-full max-w-[490px] mx-auto select-none">
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes heroPillFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes heroGlowPulse {
          0%, 100% { opacity: 0.45; transform: scale(0.98); }
          50% { opacity: 0.78; transform: scale(1.03); }
        }
        @keyframes heroCursorBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .hero-card-float {
          animation: heroFloat 5.5s ease-in-out infinite;
        }
        .hero-pill-1 {
          animation: heroPillFloat 4.2s ease-in-out infinite;
        }
        .hero-pill-2 {
          animation: heroPillFloat 4.8s ease-in-out 0.6s infinite;
        }
        .hero-glow-pulse {
          animation: heroGlowPulse 5s ease-in-out infinite;
        }
        .hero-cursor-blink {
          animation: heroCursorBlink 0.9s steps(1, end) infinite;
        }
      `}</style>

      {/* Ambient Green Bottom Glow */}
      <div
        aria-hidden="true"
        className="hero-glow-pulse pointer-events-none absolute -bottom-8 left-6 right-6 h-32 rounded-full bg-Green/25 blur-3xl"
      />

      {/* Decorative SVG Accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 -right-3 w-24 h-24 text-Green/15"
        viewBox="0 0 96 96"
        fill="none"
      >
        <defs>
          <pattern id="heroCodeDots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="96" height="96" fill="url(#heroCodeDots)" />
      </svg>

      {/* macOS Code Window */}
      <div className="hero-card-float relative z-10 rounded-2xl bg-[#0B1120] border border-[#1E293B] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
        {/* Window Header */}
        <div className="flex items-center gap-4 px-4 sm:px-5 py-3.5 bg-[#0F172A] border-b border-[#1E293B]">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
            <span className="w-3 h-3 rounded-full bg-Green" />
          </div>
          <span className="text-[#94A3B8] font-mono text-[12px] sm:text-[13px] tracking-wide">
            developer.js
          </span>
        </div>

        {/* Code Lines 1–8 */}
        <div className="px-3 sm:px-5 py-4 sm:py-5 pb-7 sm:pb-8 font-mono text-[11.5px] sm:text-[13.5px] leading-[1.85] overflow-x-auto">
          {LINE_META.map((line) => {
            const visibleInLine = Math.max(0, Math.min(line.length, typedChars - line.start));
            const isCursorLine = activeLineNum === line.num;
            let remaining = visibleInLine;

            return (
              <div
                key={line.num}
                className={`flex items-center rounded px-1.5 min-h-[1.85em] transition-colors duration-200 ${
                  !isComplete && isCursorLine ? "bg-Green/10" : ""
                }`}
              >
                <span className="w-5 sm:w-6 shrink-0 text-right pr-3 text-[#475569] text-[11px] sm:text-[12px]">
                  {line.num}
                </span>
                <code className="whitespace-pre flex items-center">
                  {line.tokens.map((token, idx) => {
                    if (remaining <= 0) return null;
                    const slice = token.text.slice(0, remaining);
                    remaining -= slice.length;
                    return (
                      <span key={idx} className={token.className}>
                        {slice}
                      </span>
                    );
                  })}
                  {isCursorLine && (
                    <span
                      aria-hidden="true"
                      className="hero-cursor-blink inline-block text-Green font-bold ml-0.5 leading-none"
                    >
                      |
                    </span>
                  )}
                </code>
              </div>
            );
          })}
        </div>
      </div>

      {/* Overlapping Bottom-Right Status Pills */}
      <div className="relative z-20 flex flex-wrap items-center justify-end gap-2.5 sm:gap-3 mt-3 sm:-mt-5 sm:pr-4">
        <div className="hero-pill-1 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0F172A]/95 border border-[#1E293B] shadow-[0_10px_25px_rgba(0,0,0,0.45)] text-white text-[12px] sm:text-[13px] font-semibold backdrop-blur-md">
          <span aria-hidden="true">⚡</span>
          <span>99 Lighthouse</span>
        </div>
        <div className="hero-pill-2 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0F172A]/95 border border-[#1E293B] shadow-[0_10px_25px_rgba(0,0,0,0.45)] text-white text-[12px] sm:text-[13px] font-semibold backdrop-blur-md">
          <span aria-hidden="true">🚀</span>
          <span>40+ apps shipped</span>
        </div>
      </div>
    </div>
  );
};

export default HeroCodeSvg;
