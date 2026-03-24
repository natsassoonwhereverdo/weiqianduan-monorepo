import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useWebSocket } from './hooks/useWebSocket';
import { Dashboard } from './pages/Dashboard';
import { HistoryPage } from './pages/HistoryPage';
import { PositionsPage } from './pages/PositionsPage';
import { TargetAddressesPage } from './pages/TargetAddressesPage';
import { SkillTestPage } from './pages/SkillTestPage';
import { Navigation } from './components/Navigation';

function App() {
  const { connected, stats, events, transactions } = useWebSocket();
  const bnbBalance = parseFloat(stats.balance || '0').toFixed(4);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen" style={{ background: '#080C14' }}>
        {/* Left Sidebar */}
        <Navigation connected={connected} stats={stats} />

        {/* Main Content */}
        <main className="flex-1 overflow-hidden flex flex-col min-w-0">
          {/* Top Bar */}
          <div
            className="flex items-center justify-between px-5 py-2.5 flex-shrink-0"
            style={{
              background: 'rgba(12,16,32,0.95)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            {/* Left: System Status */}
            <div className="flex items-center gap-5">
              {/* Live indicator */}
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                style={{
                  background: stats.isRunning ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
                  border: `1px solid ${stats.isRunning ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`,
                }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: stats.isRunning ? '#10B981' : '#EF4444',
                    boxShadow: stats.isRunning ? '0 0 6px #10B981' : '0 0 6px #EF4444',
                    animation: stats.isRunning ? 'pulseGlow 2s infinite' : 'none',
                  }}
                />
                <span
                  className="font-orbitron text-xs font-bold tracking-widest"
                  style={{ color: stats.isRunning ? '#10B981' : '#EF4444', fontSize: '0.6rem' }}
                >
                  {stats.isRunning ? 'LIVE' : 'STOPPED'}
                </span>
              </div>

              {/* Uptime */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs" style={{ color: '#334155' }}>UPTIME</span>
                <span className="font-mono-num text-xs font-semibold" style={{ color: '#64748B' }}>
                  {formatUptime(stats.uptime)}
                </span>
              </div>
            </div>

            {/* Right: Stats Pills */}
            <div className="flex items-center gap-1">
              <TopStatPill label="DETECTED" value={stats.totalDetected} color="#22D3EE" />
              <Separator />
              <TopStatPill label="COPIED" value={stats.totalCopied} color="#8B5CF6" />
              <Separator />
              <TopStatPill label="SUCCESS" value={stats.totalConfirmed} color="#10B981" />
              <Separator />
              <TopStatPill label="FAILED" value={stats.totalFailed} color="#EF4444" />

              {/* BNB Balance �?prominent */}
              <div
                className="flex items-center gap-2 ml-3 pl-4 py-1"
                style={{ borderLeft: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="text-right">
                  <div className="text-xs" style={{ color: '#334155', fontSize: '0.6rem' }}>WALLET</div>
                  <div
                    className="font-mono-num text-sm font-bold leading-none"
                    style={{ color: '#F59E0B' }}
                  >
                    {bnbBalance}
                    <span className="text-xs ml-1" style={{ color: '#78350F' }}>BNB</span>
                  </div>
                </div>
                {/* BNB Icon */}
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L8 6l4 4 4-4-4-4zM2 12l4-4 4 4-4 4-4-4zM16 8l4 4-4 4-4-4 4-4zM8 16l4 4 4-4-4-4-4 4z" fill="#F59E0B"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <div className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={
                <Dashboard stats={stats} events={events} transactions={transactions} />
              } />
              <Route path="/positions" element={<PositionsPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/targets" element={<TargetAddressesPage />} />
              <Route path="/skill-test" element={<SkillTestPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

function TopStatPill({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5">
      <span className="text-xs" style={{ color: '#334155', fontSize: '0.6rem', letterSpacing: '0.06em' }}>{label}</span>
      <span
        className="font-mono-num text-sm font-bold tabular-nums"
        style={{ color, textShadow: `0 0 12px ${color}50` }}
      >
        {value}
      </span>
    </div>
  );
}

function Separator() {
  return <div className="w-px h-4" style={{ background: 'rgba(255,255,255,0.06)' }} />;
}

function formatUptime(ms: number): string {
  if (!ms) return '0s';
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const h = Math.floor(m / 60);
  if (h > 0) return `${h}h ${m % 60}m`;
  if (m > 0) return `${m}m ${s % 60}s`;
  return `${s}s`;
}

export default App;
