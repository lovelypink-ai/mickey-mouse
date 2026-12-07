import { formatTimeDigital } from '../utils/timeParser';
import { TimeGranularity } from '../types/dialogue';

interface AnalogClockProps {
  hour: number;
  minute: number;
  granularity: TimeGranularity;
  showDigitalHint: boolean;
  onToggleDigitalHint: () => void;
}

const GRANULARITY_LABELS: Record<TimeGranularity, string> = {
  whole: '整點 (Whole Hour)',
  half: '半點 (Half Hour)',
  minutes: '幾點幾分 (Minutes)',
};

export function AnalogClock({
  hour,
  minute,
  granularity,
  showDigitalHint,
  onToggleDigitalHint,
}: AnalogClockProps) {
  const minuteAngle = minute * 6; // 360 / 60
  const hourAngle = ((hour % 12) + minute / 60) * 30; // 360 / 12

  const clockNumbers = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  return (
    <div className="flex flex-col items-center gap-3 p-4 bg-white border border-slate-200 rounded-2xl">
      <div className="text-xs font-medium text-slate-500 tracking-tight">
        {GRANULARITY_LABELS[granularity]}
      </div>

      <svg
        viewBox="0 0 180 180"
        className="w-36 h-36 sm:w-44 sm:h-44"
        role="img"
        aria-label={`Analog clock showing ${formatTimeDigital(hour, minute)}`}
      >
        {/* Outer Rim */}
        <circle
          cx="90"
          cy="90"
          r="82"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="4"
        />
        <circle
          cx="90"
          cy="90"
          r="76"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />

        {/* 60 Minute Tick Marks */}
        {Array.from({ length: 60 }).map((_, idx) => {
          const angle = (idx * 6 * Math.PI) / 180;
          const isHourMark = idx % 5 === 0;
          const r1 = isHourMark ? 68 : 71;
          const r2 = 75;
          const x1 = 90 + r1 * Math.sin(angle);
          const y1 = 90 - r1 * Math.cos(angle);
          const x2 = 90 + r2 * Math.sin(angle);
          const y2 = 90 - r2 * Math.cos(angle);
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isHourMark ? '#0F172A' : '#94A3B8'}
              strokeWidth={isHourMark ? '2.4' : '1'}
              strokeLinecap="round"
            />
          );
        })}

        {/* Hour Numbers */}
        {clockNumbers.map((num, idx) => {
          const angle = (idx * 30 * Math.PI) / 180;
          const r = 56;
          const x = 90 + r * Math.sin(angle);
          const y = 90 - r * Math.cos(angle);
          return (
            <text
              key={num}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#0F172A"
              fontSize="12"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {num}
            </text>
          );
        })}

        {/* Hour Hand (Crimson Red, shorter & thicker) */}
        <g transform={`rotate(${hourAngle} 90 90)`}>
          <line
            x1="90"
            y1="96"
            x2="90"
            y2="48"
            stroke="#DC2626"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        </g>

        {/* Minute Hand (Cerulean Blue, longer & crisper) */}
        <g transform={`rotate(${minuteAngle} 90 90)`}>
          <line
            x1="90"
            y1="98"
            x2="90"
            y2="29"
            stroke="#0284C7"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </g>

        {/* Center Pivot */}
        <circle cx="90" cy="90" r="5.5" fill="#0F172A" />
        <circle cx="90" cy="90" r="2.2" fill="#FFFFFF" />
      </svg>

      {/* Hand Legend + Digital Hint Toggle */}
      <div className="flex flex-col items-center gap-2 w-full">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-1 bg-red-600 rounded-full inline-block" />
            短針 (時)
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-1 bg-sky-600 rounded-full inline-block" />
            長針 (分)
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleDigitalHint}
          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          {showDigitalHint ? (
            <span className="font-mono tabular-nums font-bold text-slate-900">
              {formatTimeDigital(hour, minute)} (點擊隱藏)
            </span>
          ) : (
            '顯示數字時間提示'
          )}
        </button>
      </div>
    </div>
  );
}
