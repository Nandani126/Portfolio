import React from 'react';
import { BarChart3, Globe2, PieChart, Sparkles, Star, Users } from 'lucide-react';

/**
 * Stylized, brand-matched BI dashboard preview graphics for each project.
 * Deliberately uses abstract labels & shapes (no fabricated resume metrics)
 * until actual dashboard screenshots are provided in project.screenshotUrl.
 */
export default function ProjectVisual({ type, screenshotUrl, title }) {
  if (screenshotUrl) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071126] via-[#0B1733] to-[#130D2B] p-2.5 sm:p-3">
        <img
          src={screenshotUrl}
          alt={`${title} dashboard screenshot`}
          className="h-full w-full rounded-xl bg-white/95 object-contain shadow-md transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (type === 'restaurant') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071126] via-[#0B1733] to-[#130D2B] p-4 sm:p-5">
        {/* Glow */}
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-electric-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-10 left-8 h-36 w-36 rounded-full bg-violetglow-500/20 blur-3xl"
        />

        {/* Mock BI toolbar */}
        <div className="relative flex items-center justify-between border-b border-slate-700/45 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-electric-500/20 text-electric-300">
              <Star className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-200">
              Power BI · Ratings &amp; Pricing
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-400/75" />
            <span className="h-1.5 w-1.5 rounded-full bg-violetglow-400/75" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-500/60" />
          </div>
        </div>

        {/* KPI tiles */}
        <div className="relative mt-3 grid grid-cols-3 gap-2">
          {['Avg Rating', 'Price Tier', 'Vote Volume'].map((label, idx) => (
            <div
              key={label}
              className="rounded-xl border border-slate-700/45 bg-navy-950/65 p-2.5 backdrop-blur-sm"
            >
              <p className="truncate font-mono text-[9px] uppercase tracking-wider text-slate-400">
                {label}
              </p>
              <div className="mt-2 h-2 w-3/4 rounded-full bg-gradient-to-r from-electric-400/70 to-violetglow-400/70" />
              <div
                className="mt-1.5 h-1.5 rounded-full bg-slate-700/70"
                style={{ width: idx === 1 ? '50%' : '62%' }}
              />
            </div>
          ))}
        </div>

        {/* Chart panels */}
        <div className="relative mt-3 grid flex-1 grid-cols-12 gap-2.5">
          {/* Bar chart: rating distribution */}
          <div className="col-span-7 flex flex-col justify-between rounded-xl border border-slate-700/45 bg-navy-950/60 p-3">
            <p className="font-mono text-[9px] text-slate-400">Rating &amp; Voting Pattern</p>
            <div className="mt-2 flex h-20 items-end gap-1.5">
              {[36, 58, 72, 92, 64, 80, 48].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm transition-all duration-500"
                  style={{
                    height: `${h}%`,
                    background:
                      i === 3 || i === 5
                        ? 'linear-gradient(180deg, #38BDF8 0%, #7C3AED 100%)'
                        : 'linear-gradient(180deg, rgba(56,189,248,0.45) 0%, rgba(59,130,246,0.18) 100%)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Scatter / pricing cluster */}
          <div className="col-span-5 flex flex-col justify-between rounded-xl border border-slate-700/45 bg-navy-950/60 p-3">
            <p className="font-mono text-[9px] text-slate-400">SQL Price Query</p>
            <svg viewBox="0 0 100 60" className="mt-1 h-20 w-full">
              <line x1="8" y1="52" x2="96" y2="52" stroke="rgba(148,163,184,0.2)" strokeWidth="1" />
              <line x1="8" y1="8" x2="8" y2="52" stroke="rgba(148,163,184,0.2)" strokeWidth="1" />
              {[
                [22, 38, 4, '#38BDF8'],
                [34, 28, 5, '#60A5FA'],
                [46, 34, 3.5, '#8B5CF6'],
                [58, 18, 6, '#38BDF8'],
                [69, 24, 4.5, '#A78BFA'],
                [80, 14, 5, '#7DD3FC'],
                [88, 22, 3.5, '#8B5CF6'],
              ].map(([cx, cy, r, fill], idx) => (
                <circle key={idx} cx={cx} cy={cy} r={r} fill={fill} opacity="0.82" />
              ))}
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'hr') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0A0E24] via-[#101330] to-[#081529] p-4 sm:p-5">
        <div
          aria-hidden="true"
          className="absolute -left-8 top-4 h-40 w-40 rounded-full bg-violetglow-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-8 right-6 h-36 w-36 rounded-full bg-electric-500/20 blur-3xl"
        />

        {/* Toolbar */}
        <div className="relative flex items-center justify-between border-b border-slate-700/45 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-violetglow-500/20 text-violetglow-400">
              <Users className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-200">
              Tableau · Workforce &amp; Attrition
            </span>
          </div>
          <Sparkles className="h-3.5 w-3.5 text-electric-400/70" />
        </div>

        {/* KPI tiles */}
        <div className="relative mt-3 grid grid-cols-3 gap-2">
          {['Attrition Rate', 'Avg Tenure', 'Headcount'].map((label, idx) => (
            <div
              key={label}
              className="rounded-xl border border-slate-700/45 bg-navy-950/65 p-2.5"
            >
              <p className="truncate font-mono text-[9px] uppercase tracking-wider text-slate-400">
                {label}
              </p>
              <div
                className="mt-2 h-2 rounded-full"
                style={{
                  width: idx === 0 ? '68%' : idx === 1 ? '55%' : '82%',
                  background:
                    idx === 0
                      ? 'linear-gradient(90deg, #A78BFA, #38BDF8)'
                      : 'linear-gradient(90deg, #3B82F6, #8B5CF6)',
                }}
              />
              <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-slate-700/65" />
            </div>
          ))}
        </div>

        {/* Donut + Horizontal department bars */}
        <div className="relative mt-3 grid flex-1 grid-cols-12 gap-2.5">
          <div className="col-span-5 flex flex-col items-center justify-center rounded-xl border border-slate-700/45 bg-navy-950/60 p-3">
            <svg viewBox="0 0 80 80" className="h-20 w-20">
              <circle
                cx="40"
                cy="40"
                r="28"
                fill="none"
                stroke="rgba(51,65,85,0.45)"
                strokeWidth="10"
              />
              <circle
                cx="40"
                cy="40"
                r="28"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="10"
                strokeDasharray="112 176"
                strokeLinecap="round"
                transform="rotate(-90 40 40)"
              />
              <circle
                cx="40"
                cy="40"
                r="28"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="10"
                strokeDasharray="48 176"
                strokeDashoffset="-118"
                strokeLinecap="round"
                transform="rotate(-90 40 40)"
              />
            </svg>
            <p className="mt-1 text-center font-mono text-[9px] text-slate-400">
              Attrition by Gender
            </p>
          </div>

          <div className="col-span-7 flex flex-col justify-between rounded-xl border border-slate-700/45 bg-navy-950/60 p-3">
            <p className="font-mono text-[9px] text-slate-400">Dept &amp; Education Attrition</p>
            <div className="mt-2 space-y-2.5">
              {[
                ['Dept', 86],
                ['Edu', 64],
                ['Age', 52],
                ['Job', 74],
              ].map(([lbl, w], i) => (
                <div key={lbl} className="flex items-center gap-2">
                  <span className="w-7 font-mono text-[8px] text-slate-400">{lbl}</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-800/80">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${w}%`,
                        background:
                          i % 2 === 0
                            ? 'linear-gradient(90deg, #8B5CF6, #38BDF8)'
                            : 'linear-gradient(90deg, #2563EB, #7DD3FC)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: superstore
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#061022] via-[#0B1732] to-[#111033] p-4 sm:p-5">
      <div
        aria-hidden="true"
        className="absolute -right-8 bottom-4 h-40 w-40 rounded-full bg-electric-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute left-6 -top-8 h-36 w-36 rounded-full bg-indigo-500/20 blur-3xl"
      />

      {/* Toolbar */}
      <div className="relative flex items-center justify-between border-b border-slate-700/45 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-500/20 text-sky-300">
            <Globe2 className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-200">
            Power BI · Sales &amp; Regional Trends
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400">
          <BarChart3 className="h-3.5 w-3.5 text-electric-400" />
          <PieChart className="h-3.5 w-3.5 text-violetglow-400" />
        </div>
      </div>

      {/* KPI strip */}
      <div className="relative mt-3 grid grid-cols-3 gap-2">
        {['Sales & Profit', 'Orders & Qty', '15-Day Forecast'].map((label, idx) => (
          <div
            key={label}
            className="rounded-xl border border-slate-700/45 bg-navy-950/65 p-2.5"
          >
            <p className="truncate font-mono text-[9px] uppercase tracking-wider text-slate-400">
              {label}
            </p>
            <div
              className="mt-2 h-2 rounded-full bg-gradient-to-r from-sky-400/80 to-violetglow-400/80"
              style={{ width: idx === 0 ? '78%' : idx === 1 ? '62%' : '70%' }}
            />
            <div className="mt-1.5 h-1.5 w-2/5 rounded-full bg-slate-700/65" />
          </div>
        ))}
      </div>

      {/* Area trend + regional nodes */}
      <div className="relative mt-3 grid flex-1 grid-cols-12 gap-2.5">
        <div className="col-span-7 flex flex-col justify-between rounded-xl border border-slate-700/45 bg-navy-950/60 p-3">
          <p className="font-mono text-[9px] text-slate-400">
            Monthly YoY &amp; 15-Day Forecast
          </p>
          <svg viewBox="0 0 180 65" className="mt-1 h-20 w-full">
            <defs>
              <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,52 L28,44 L56,47 L86,28 L118,32 L148,16 L180,22 L180,62 L0,62 Z"
              fill="url(#salesGrad)"
            />
            <path
              d="M0,52 L28,44 L56,47 L86,28 L118,32 L148,16"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M148,16 L164,12 L180,14"
              fill="none"
              stroke="#A78BFA"
              strokeWidth="2.2"
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
            <path
              d="M0,58 L28,53 L56,50 L86,42 L118,44 L148,32 L180,35"
              fill="none"
              stroke="#7DD3FC"
              strokeOpacity="0.65"
              strokeWidth="1.6"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Regional bubble map */}
        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-slate-700/45 bg-navy-950/60 p-3">
          <p className="font-mono text-[9px] text-slate-400">Sales by State</p>
          <svg viewBox="0 0 100 62" className="mt-1 h-20 w-full">
            <path
              d="M14,22 Q28,10 52,18 T88,24 Q90,42 72,48 T26,46 Q10,36 14,22 Z"
              fill="rgba(56,189,248,0.08)"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="1"
            />
            <circle cx="30" cy="28" r="6" fill="#38BDF8" opacity="0.7" />
            <circle cx="30" cy="28" r="10" fill="none" stroke="#38BDF8" opacity="0.3" />
            <circle cx="56" cy="24" r="8" fill="#8B5CF6" opacity="0.7" />
            <circle cx="72" cy="36" r="5" fill="#7DD3FC" opacity="0.8" />
            <circle cx="46" cy="40" r="4.5" fill="#A78BFA" opacity="0.75" />
          </svg>
        </div>
      </div>
    </div>
  );
}
