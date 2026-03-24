import { SystemEvent } from '../types';
import { formatTime } from '../utils/helpers';
import { Terminal } from 'lucide-react';

interface EventLogProps {
  events: SystemEvent[];
}

const TYPE_MAP = {
  info:    { color: '#22D3EE', dot: '#22D3EE', label: 'INF' },
  success: { color: '#10B981', dot: '#10B981', label: 'OK ' },
  warning: { color: '#F59E0B', dot: '#F59E0B', label: 'WRN' },
  error:   { color: '#EF4444', dot: '#EF4444', label: 'ERR' },
};

export function EventLog({ events }: EventLogProps) {
  return (
    <div
      className="rounded-2xl flex flex-col overflow-hidden"
      style={{
        background: 'rgba(13,18,33,0.9)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-3.5 flex-shrink-0"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(34,211,238,0.10)', border: '1px solid rgba(34,211,238,0.2)' }}
          >
            <Terminal className="w-3.5 h-3.5" style={{ color: '#22D3EE' }} />
          </div>
          <div>
            <span className="text-sm font-semibold" style={{ color: '#E2E8F0' }}>系统日志</span>
            <span className="text-xs ml-2" style={{ color: '#334155' }}>实时事件流</span>
          </div>
        </div>
        <div
          className="font-mono-num text-xs px-2.5 py-1 rounded-lg"
          style={{ color: '#475569', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {events.length} entries
        </div>
      </div>

      {/* Terminal-style Log Area */}
      <div
        className="flex-1 overflow-y-auto p-4"
        style={{
          background: 'rgba(4,6,12,0.6)',
          minHeight: 0,
        }}
      >
        {/* Terminal prompt header */}
        <div className="flex items-center gap-2 mb-3 pb-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
          <div className="w-2 h-2 rounded-full" style={{ background: '#EF4444' }} />
          <div className="w-2 h-2 rounded-full" style={{ background: '#F59E0B' }} />
          <div className="w-2 h-2 rounded-full" style={{ background: '#10B981' }} />
          <span className="font-mono text-xs ml-2" style={{ color: '#334155', fontSize: '0.65rem' }}>
            copy-trader �?system log
          </span>
        </div>

        {events.length === 0 ? (
          <div className="flex items-center gap-2" style={{ color: '#1E293B' }}>
            <span className="font-mono text-xs" style={{ color: '#10B981' }}>$</span>
            <span className="font-mono text-xs animate-pulse" style={{ color: '#1E293B' }}>
              awaiting events...
            </span>
          </div>
        ) : (
          <div className="space-y-0.5">
            {[...events].reverse().map((event, index) => {
              const t = TYPE_MAP[event.type] ?? TYPE_MAP.info;
              return (
                <div
                  key={`${event.timestamp}-${index}`}
                  className="slide-in flex items-start gap-2 py-0.5 font-mono text-xs group rounded px-1 -mx-1"
                  style={{ transition: 'background 0.1s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '')}
                >
                  {/* Timestamp */}
                  <span className="flex-shrink-0" style={{ color: '#1E293B', fontSize: '0.6rem', lineHeight: '1.5' }}>
                    {formatTime(event.timestamp)}
                  </span>

                  {/* Dot */}
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1"
                    style={{ background: t.dot, boxShadow: `0 0 4px ${t.dot}` }}
                  />

                  {/* Level */}
                  <span
                    className="flex-shrink-0 font-bold"
                    style={{ color: t.color, fontSize: '0.6rem', lineHeight: '1.5', letterSpacing: '0.05em', minWidth: '2em' }}
                  >
                    {t.label}
                  </span>

                  {/* Category tag */}
                  <span
                    className="flex-shrink-0 px-1 rounded"
                    style={{
                      color: '#475569',
                      background: 'rgba(255,255,255,0.04)',
                      fontSize: '0.6rem',
                      lineHeight: '1.5',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {event.category}
                  </span>

                  {/* Message */}
                  <span className="flex-1 min-w-0 break-all" style={{ color: '#64748B', fontSize: '0.7rem', lineHeight: '1.5' }}>
                    {event.message}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}


interface EventLogProps {
  events: SystemEvent[];
}
