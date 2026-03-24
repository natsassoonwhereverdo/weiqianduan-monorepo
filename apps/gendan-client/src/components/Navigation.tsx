import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Wallet,
  History,
  Target,
  Wifi,
  WifiOff,
  Activity,
  FlaskConical,
} from 'lucide-react';

interface NavigationProps {
  connected: boolean;
  stats: any;
}

const NAV_ITEMS = [
  { path: '/',           label: '控制台',     icon: LayoutDashboard },
  { path: '/positions',  label: '持仓盈亏',   icon: Wallet },
  { path: '/history',    label: '历史记录',   icon: History },
  { path: '/targets',    label: '跟单对象',   icon: Target },
  { path: '/skill-test', label: 'Skill测试',  icon: FlaskConical },
];

export function Navigation({ connected, stats }: NavigationProps) {
  const location = useLocation();
  const successRate = Number(stats.successRate) || 0;

  return (
    <aside
      className="flex flex-col w-[220px] min-h-screen flex-shrink-0 relative"
      style={{
        background: 'linear-gradient(180deg, #0C1020 0%, #080C14 100%)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Subtle side glow */}
      <div
        className="absolute right-0 top-0 bottom-0 w-px"
        style={{
          background: 'linear-gradient(180deg, transparent, rgba(245,158,11,0.15) 30%, rgba(139,92,246,0.15) 70%, transparent)',
        }}
      />

      {/* Logo */}
      <div className="px-5 py-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        {/* Logo Icon */}
        <div className="flex items-center gap-3 mb-1">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(139,92,246,0.2) 100%)',
              border: '1px solid rgba(245,158,11,0.3)',
            }}
          >
            {/* BNB Chain icon shape */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L8 6l4 4 4-4-4-4zM2 12l4-4 4 4-4 4-4-4zM16 8l4 4-4 4-4-4 4-4zM8 16l4 4 4-4-4-4-4 4z" fill="#F59E0B"/>
            </svg>
          </div>
          <div>
            <div
              className="font-orbitron text-sm font-bold leading-none tracking-wider"
              style={{ color: '#F8FAFC' }}
            >
              COPY
            </div>
            <div
              className="font-orbitron text-xs font-bold leading-none tracking-widest mt-0.5"
              style={{ color: '#F59E0B' }}
            >
              TRADER
            </div>
          </div>
        </div>

        {/* Network Badge */}
        <div
          className="flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-full w-fit"
          style={{
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.15)',
          }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: '#10B981',
              boxShadow: '0 0 6px #10B981',
              animation: 'pulseGlow 2s infinite',
            }}
          />
          <span
            className="font-mono text-xs font-semibold"
            style={{ color: '#F59E0B', fontSize: '0.6rem', letterSpacing: '0.1em' }}
          >
            BSC MAINNET
          </span>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 p-3 space-y-1 mt-2">
        <div
          className="text-xs font-semibold tracking-widest mb-3 px-3"
          style={{ color: '#1E293B', fontSize: '0.6rem' }}
        >
          NAVIGATION
        </div>
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
          const active = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`nav-item ${active ? 'active' : ''}`}
            >
              <Icon
                className="w-4 h-4 flex-shrink-0"
                style={{ color: active ? '#F59E0B' : undefined }}
              />
              <span className="text-sm">{label}</span>
              {active && (
                <div className="ml-auto flex items-center gap-1">
                  <div
                    className="w-1 h-1 rounded-full"
                    style={{ background: '#F59E0B', boxShadow: '0 0 6px #F59E0B' }}
                  />
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div
        className="p-3 space-y-2"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        {/* WS Status */}
        <div
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl"
          style={{
            background: connected ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
            border: `1px solid ${connected ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}`,
          }}
        >
          {connected ? (
            <Wifi className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#10B981' }} />
          ) : (
            <WifiOff className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#EF4444' }} />
          )}
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold" style={{ color: connected ? '#10B981' : '#EF4444' }}>
              {connected ? 'WebSocket 已连接' : '连接中断'}
            </div>
            <div className="text-xs" style={{ color: '#334155', fontSize: '0.65rem' }}>
              实时数据推送
            </div>
          </div>
        </div>

        {/* Success Rate */}
        <div
          className="px-3 py-2.5 rounded-xl"
          style={{
            background: 'rgba(255,255,255,0.025)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Activity className="w-3 h-3" style={{ color: '#475569' }} />
              <span className="text-xs" style={{ color: '#475569' }}>成功率</span>
            </div>
            <span
              className="font-mono-num text-xs font-bold"
              style={{ color: successRate >= 80 ? '#10B981' : successRate >= 60 ? '#F59E0B' : '#EF4444' }}
            >
              {successRate}%
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(successRate, 100)}%`,
                background: successRate >= 80
                  ? 'linear-gradient(90deg, #10B981, #34D399)'
                  : successRate >= 60
                  ? 'linear-gradient(90deg, #F59E0B, #FBBF24)'
                  : 'linear-gradient(90deg, #EF4444, #F87171)',
              }}
            />
          </div>
        </div>

        {/* Version */}
        <div className="flex items-center justify-between px-3 py-1">
          <span
            className="font-mono text-xs"
            style={{ color: '#1E293B', fontSize: '0.6rem' }}
          >
            v2.0.0
          </span>
          <span
            className="font-mono text-xs"
            style={{ color: '#1E293B', fontSize: '0.6rem' }}
          >
            © 2026
          </span>
        </div>
      </div>
    </aside>
  );
}
