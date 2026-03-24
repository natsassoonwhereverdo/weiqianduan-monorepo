import { useState, useEffect } from 'react';
import { RefreshCw, TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface Position {
  tokenAddress: string;
  tokenSymbol: string;
  amount: string;
  avgPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
}

interface PositionsPageProps {}

const formatWei = (wei: string, decimals: number = 4) => {
  const num = parseFloat(wei);
  if (num === 0) return '0';
  if (num < 0.0001) return '<0.0001';
  return num.toFixed(decimals);
};

// Binance-style price display: full decimal precision for small numbers
const formatPriceDisplay = (val: number) => {
  if (!val || val === 0) return '0';

  if (val >= 1) {
    return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 8 });
  }

  const str = val.toFixed(20);
  const match = str.match(/^0\.(0*)([1-9]\d*)/);

  if (match) {
    const leadingZeros = match[1].length;
    const precision = leadingZeros + 6;
    return val.toFixed(Math.min(precision, 15)).replace(/\.?0+$/, '');
  }

  return val.toFixed(6).replace(/\.?0+$/, '');
};

export function PositionsPage({}: PositionsPageProps) {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPositions = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/positions');
      if (!response.ok) throw new Error('Failed to fetch positions');
      const data = await response.json();
      setPositions(data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPositions();
  }, []);

  const totalValue = positions.reduce((sum, pos) => sum + (parseFloat(pos.amount) * pos.currentPrice), 0);
  const totalPnl = positions.reduce((sum, pos) => sum + pos.pnl, 0);
  const totalPnlPercent = totalValue > 0 ? (totalPnl / (totalValue - totalPnl)) * 100 : 0;

  return (
    <div className="p-5 flex flex-col gap-5" style={{ minHeight: 'calc(100vh - 49px)' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-orbitron text-lg font-bold tracking-wide" style={{ color: '#F1F5F9' }}>持仓管理</h1>
          <p className="text-xs mt-1" style={{ color: '#334155' }}>
            当前活跃持仓 · 实时盈亏计算
          </p>
        </div>
        <button
          onClick={fetchPositions}
          disabled={loading}
          className="btn-ghost"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          刷新
        </button>
      </div>

      {/* Portfolio Summary */}
      <div
        className="relative rounded-2xl p-5 overflow-hidden"
        style={{
          background: 'rgba(13,18,33,0.9)',
          border: '1px solid rgba(245,158,11,0.2)',
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.5), transparent)' }} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryMetric
            label="总价值"
            value={`$${totalValue.toFixed(2)}`}
            subtitle="USD"
            color="#F59E0B"
            highlight
          />
          <SummaryMetric
            label="总盈亏"
            value={`${totalPnl >= 0 ? '+' : ''}$${totalPnl.toFixed(2)}`}
            subtitle={`${totalPnlPercent >= 0 ? '+' : ''}${totalPnlPercent.toFixed(2)}%`}
            color={totalPnl >= 0 ? '#10B981' : '#EF4444'}
          />
          <SummaryMetric
            label="持仓数量"
            value={positions.length.toString()}
            subtitle="个代币"
            color="#8B5CF6"
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div
          className="px-4 py-3 rounded-xl text-sm flex items-center justify-between"
          style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444' }}
        >
          <span>{error}</span>
          <button onClick={() => setError('')} className="cursor-pointer opacity-60 hover:opacity-100 transition-opacity">
            ✕
          </button>
        </div>
      )}

      {/* Positions List */}
      <div className="flex-1">
        {loading ? (
          <div className="flex items-center justify-center flex-1 gap-3" style={{ color: '#334155' }}>
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span>加载中...</span>
          </div>
        ) : positions.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 gap-4"
            style={{ color: '#334155' }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <Wallet className="w-8 h-8" />
            </div>
            <div className="text-center">
              <div className="font-semibold mb-1">暂无持仓</div>
              <div className="text-sm">复制交易后将显示在这里</div>
            </div>
          </div>
        ) : (
          <div className="grid gap-4">
            {positions.map((position) => (
              <DataRow key={position.tokenAddress} position={position} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DataRow({ position }: { position: Position }) {
  const isPositive = position.pnl >= 0;

  return (
    <div
      className="rounded-2xl p-5 transition-all hover:translate-y-[-2px]"
      style={{
        background: 'rgba(13,18,33,0.9)',
        border: '1px solid rgba(255,255,255,0.06)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Token Avatar */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(139,92,246,0.15) 100%)',
              border: '1px solid rgba(245,158,11,0.25)',
              color: '#F59E0B',
            }}
          >
            {position.tokenSymbol.slice(0, 2).toUpperCase()}
          </div>

          <div>
            <div className="font-semibold" style={{ color: '#F1F5F9' }}>{position.tokenSymbol}</div>
            <div className="font-mono text-xs" style={{ color: '#64748B' }}>
              {position.tokenAddress.slice(0, 6)}...{position.tokenAddress.slice(-4)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Amount */}
          <div className="text-right">
            <div className="font-mono-num text-sm font-semibold" style={{ color: '#F1F5F9' }}>
              {formatWei(position.amount)}
            </div>
            <div className="text-xs" style={{ color: '#334155' }}>持有量</div>
          </div>

          {/* Avg Price */}
          <div className="text-right">
            <div className="font-mono-num text-sm font-semibold" style={{ color: '#F1F5F9' }}>
              ${formatPriceDisplay(position.avgPrice)}
            </div>
            <div className="text-xs" style={{ color: '#334155' }}>平均价</div>
          </div>

          {/* Current Price */}
          <div className="text-right">
            <div className="font-mono-num text-sm font-semibold" style={{ color: '#F1F5F9' }}>
              ${formatPriceDisplay(position.currentPrice)}
            </div>
            <div className="text-xs" style={{ color: '#334155' }}>当前价</div>
          </div>

          {/* P&L */}
          <div className="text-right">
            <div className="flex items-center gap-1.5">
              {isPositive ? (
                <TrendingUp className="w-4 h-4" style={{ color: '#10B981' }} />
              ) : (
                <TrendingDown className="w-4 h-4" style={{ color: '#EF4444' }} />
              )}
              <div>
                <div
                  className="font-mono-num text-sm font-bold"
                  style={{ color: isPositive ? '#10B981' : '#EF4444' }}
                >
                  {isPositive ? '+' : ''}${position.pnl.toFixed(2)}
                </div>
                <div
                  className="text-xs font-semibold"
                  style={{ color: isPositive ? '#10B981' : '#EF4444' }}
                >
                  {isPositive ? '+' : ''}{position.pnlPercent.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryMetric({
  label,
  value,
  subtitle,
  color,
  highlight = false
}: {
  label: string;
  value: string;
  subtitle?: string;
  color: string;
  highlight?: boolean;
}) {
  return (
    <div className="text-center">
      <div className="text-xs mb-1" style={{ color: '#334155' }}>{label}</div>
      <div
        className="font-mono-num text-xl font-bold"
        style={{
          color,
          textShadow: highlight ? `0 0 12px ${color}50` : undefined
        }}
      >
        {value}
      </div>
      {subtitle && (
        <div className="font-mono text-xs mt-0.5" style={{ color: '#334155' }}>{subtitle}</div>
      )}
    </div>
  );
}
