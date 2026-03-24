import { TransactionEvent } from '../types';
import { formatTime, shortenAddress, getBscScanLink, copyToClipboard, formatBNB } from '../utils/helpers';
import { ExternalLink, Copy, ArrowRightLeft, TrendingUp, TrendingDown } from 'lucide-react';

interface TransactionListProps {
  transactions: TransactionEvent[];
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; border: string }> = {
  detected: { label: 'DETECTED', color: '#22D3EE', bg: 'rgba(34,211,238,0.08)', border: 'rgba(34,211,238,0.2)' },
  copied:   { label: 'EXECUTING', color: '#F59E0B', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)' },
  confirmed:{ label: 'CONFIRMED', color: '#10B981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)' },
  failed:   { label: 'FAILED',    color: '#EF4444', bg: 'rgba(239,68,68,0.08)',  border: 'rgba(239,68,68,0.2)' },
  sell:     { label: 'SOLD',      color: '#8B5CF6', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)' },
};

export function TransactionList({ transactions }: TransactionListProps) {
  const handleCopy = (text: string) => copyToClipboard(text);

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
            style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.2)' }}
          >
            <ArrowRightLeft className="w-3.5 h-3.5" style={{ color: '#8B5CF6' }} />
          </div>
          <div>
            <span className="text-sm font-semibold" style={{ color: '#E2E8F0' }}>交易记录</span>
            <span className="text-xs ml-2" style={{ color: '#334155' }}>实时跟单流水</span>
          </div>
        </div>
        <div
          className="font-mono-num text-xs px-2.5 py-1 rounded-lg"
          style={{ color: '#475569', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {transactions.length} txns
        </div>
      </div>

      {/* Transaction Feed */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3" style={{ color: '#1E293B' }}>
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono" style={{ color: '#1E293B' }}>等待交易信号...</span>
          </div>
        ) : (
          <div>
            {transactions.map((tx, index) => {
              const st = STATUS_CONFIG[tx.type] ?? STATUS_CONFIG.detected;
              const isProfit = tx.profit && parseFloat(tx.profit) >= 0;
              const hasProfit = tx.isSell && tx.profit !== undefined;

              return (
                <div
                  key={`${tx.txHash}-${index}`}
                  className="slide-in px-5 py-3.5 transition-all duration-150 cursor-default group"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '')}
                >
                  {/* Row 1: Status + Direction + Token + Time */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {/* Status badge */}
                      <span
                        className="font-mono-num font-bold px-2 py-0.5 rounded-md"
                        style={{
                          color: st.color,
                          background: st.bg,
                          border: `1px solid ${st.border}`,
                          fontSize: '0.6rem',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {st.label}
                      </span>

                      {/* Direction */}
                      <div
                        className="flex items-center gap-1 px-1.5 py-0.5 rounded"
                        style={{
                          background: tx.isSell ? 'rgba(139,92,246,0.08)' : 'rgba(34,211,238,0.08)',
                        }}
                      >
                        {tx.isSell
                          ? <TrendingDown className="w-3 h-3" style={{ color: '#8B5CF6' }} />
                          : <TrendingUp className="w-3 h-3" style={{ color: '#22D3EE' }} />
                        }
                        <span
                          className="font-mono text-xs font-semibold"
                          style={{ color: tx.isSell ? '#8B5CF6' : '#22D3EE', fontSize: '0.65rem' }}
                        >
                          {tx.isSell ? 'SELL' : 'BUY'}
                        </span>
                      </div>

                      {/* Token */}
                      {tx.tokenSymbol && (
                        <span className="text-sm font-bold" style={{ color: '#F1F5F9' }}>
                          {tx.tokenSymbol}
                        </span>
                      )}
                    </div>

                    <span className="font-mono-num text-xs" style={{ color: '#334155' }}>
                      {formatTime(tx.timestamp)}
                    </span>
                  </div>

                  {/* Row 2: Stats + Hash */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      {tx.followAmount && (
                        <div className="flex items-center gap-1">
                          <span className="text-xs" style={{ color: '#334155' }}>投入</span>
                          <span className="font-mono-num text-xs font-bold" style={{ color: '#10B981' }}>
                            {formatBNB(tx.followAmount)} BNB
                          </span>
                        </div>
                      )}

                      {tx.followTime !== undefined && (
                        <div className="flex items-center gap-1">
                          <span className="text-xs" style={{ color: '#334155' }}>延迟</span>
                          <span
                            className="font-mono-num text-xs font-bold"
                            style={{
                              color: tx.followTime < 500 ? '#10B981'
                                   : tx.followTime < 1500 ? '#F59E0B' : '#EF4444',
                            }}
                          >
                            {tx.followTime}ms
                          </span>
                        </div>
                      )}

                      {hasProfit && (
                        <div
                          className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg"
                          style={{
                            background: isProfit ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
                            border: `1px solid ${isProfit ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`,
                          }}
                        >
                          <span className="text-xs" style={{ color: '#475569' }}>P&L</span>
                          <span
                            className="font-mono-num text-xs font-bold"
                            style={{ color: isProfit ? '#10B981' : '#EF4444' }}
                          >
                            {isProfit ? '+' : ''}{formatBNB(tx.profit!)} BNB
                          </span>
                          {tx.profitPercent !== undefined && (
                            <span
                              className="font-mono-num text-xs"
                              style={{ color: isProfit ? '#10B981' : '#EF4444' }}
                            >
                              ({isProfit ? '+' : ''}{tx.profitPercent.toFixed(1)}%)
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Hash Controls */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <code className="font-mono text-xs" style={{ color: '#334155' }}>
                        {shortenAddress(tx.txHash, 4)}
                      </code>
                      <button
                        onClick={() => handleCopy(tx.txHash)}
                        className="p-1 rounded transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
                        style={{ color: '#475569' }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#94A3B8')}
                        onMouseLeave={e => (e.currentTarget.style.color = '#475569')}
                        title="复制哈希"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      <a
                        href={getBscScanLink(tx.txHash)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 rounded transition-colors opacity-0 group-hover:opacity-100"
                        style={{ color: '#475569' }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#F59E0B')}
                        onMouseLeave={e => (e.currentTarget.style.color = '#475569')}
                        title="�?BSCScan 查看"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Row 3: Error */}
                  {tx.error && (
                    <div
                      className="mt-2 px-2.5 py-1.5 rounded-lg font-mono text-xs"
                      style={{ color: '#EF4444', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}
                    >
                      �?{tx.error}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}


interface TransactionListProps {
  transactions: TransactionEvent[];
}
