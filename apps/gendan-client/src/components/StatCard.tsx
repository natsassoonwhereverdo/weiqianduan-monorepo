import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  accent?: string;
  subtitle?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export function StatCard({ title, value, icon, accent = '#F59E0B', subtitle, trend }: StatCardProps) {
  return (
    <div
      className="relative rounded-2xl p-4 overflow-hidden cursor-default transition-all duration-300 group"
      style={{
        background: 'rgba(13,18,33,0.9)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = `${accent}30`;
        el.style.transform = 'translateY(-1px)';
        el.style.boxShadow = `0 8px 32px ${accent}0D, 0 0 0 1px ${accent}20`;
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = 'rgba(255,255,255,0.06)';
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = '';
      }}
    >
      {/* Top gradient line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent 0%, ${accent}60 50%, transparent 100%)` }}
      />

      {/* Corner glow */}
      <div
        className="absolute top-0 right-0 w-16 h-16 rounded-bl-full pointer-events-none"
        style={{ background: `radial-gradient(circle at top right, ${accent}12, transparent 70%)` }}
      />

      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p
            className="font-orbitron text-xs font-semibold tracking-widest mb-3 uppercase"
            style={{ color: '#334155', fontSize: '0.6rem' }}
          >
            {title}
          </p>
          <p
            className="font-mono-num text-2xl font-bold leading-none"
            style={{
              color: '#F1F5F9',
              textShadow: `0 0 20px ${accent}20`,
            }}
          >
            {value}
          </p>
          {(subtitle || trend) && (
            <div className="mt-2 flex items-center gap-1.5">
              {trend && (
                <span
                  className="font-mono-num text-xs font-bold px-1.5 py-0.5 rounded"
                  style={{
                    color: trend.isPositive ? '#10B981' : '#EF4444',
                    background: trend.isPositive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                  }}
                >
                  {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
                </span>
              )}
              {subtitle && (
                <span className="text-xs" style={{ color: '#475569' }}>{subtitle}</span>
              )}
            </div>
          )}
        </div>

        {/* Icon box */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: `${accent}12`,
            border: `1px solid ${accent}25`,
          }}
        >
          <div style={{ color: accent }}>{icon}</div>
        </div>
      </div>
    </div>
  );
}
