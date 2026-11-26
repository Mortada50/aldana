import React from 'react';

export default function MetricCard({
  title,
  value,
  subtext,
  icon: Icon,
  accentColor = '#5de1fa',
  badgeText,
  badgeType = 'neutral',
}) {
  const badgeStyles = {
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    info: 'bg-[#5de1fa]/15 text-[#5de1fa] border-[#5de1fa]/30',
    purple: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    neutral: 'bg-white/10 text-slate-300 border-white/10',
  };

  return (
    <div className="relative group p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md overflow-hidden">
      {/* Background Accent Glow */}
      <div
        className="absolute -top-12 -left-12 w-28 h-28 rounded-full blur-2xl opacity-20 group-hover:opacity-35 transition-opacity pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-slate-400 mb-2">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {value}
          </h3>
        </div>

        {Icon && (
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-105"
            style={{
              backgroundColor: `${accentColor}18`,
              borderColor: `${accentColor}35`,
              color: accentColor,
            }}
          >
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      {(subtext || badgeText) && (
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
          {subtext && <span className="text-slate-400">{subtext}</span>}
          {badgeText && (
            <span
              className={`px-2 py-0.5 rounded-full border text-[11px] font-medium ${
                badgeStyles[badgeType] || badgeStyles.neutral
              }`}
            >
              {badgeText}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
