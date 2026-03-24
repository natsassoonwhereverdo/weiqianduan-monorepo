import { useEffect, useState } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight, Loader2, History, TrendingUp, TrendingDown } from 'lucide-react';

interface HistoryItem {
    id: number;
    txHash: string;
    targetAddress: string;
    type: string;
    tokenSymbol: string;
    tokenAddress: string;
    amountIn: string;
    amountOut: string;
    price: string;
    totalValue: string;
    quantity: string;
    timestamp: string;
    receivedAt: string;
    confirmedAt?: string;
    targetPrice?: string;
    priceDiff?: string;
    isCheaper?: boolean;
    buyPrice?: string;
    sellPrice?: string;
    profitAmount?: string;
    profitPercent?: string;
    isProfit?: boolean;
}


export function HistoryPage() {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [bnbPrice, setBnbPrice] = useState<number | null>(null);
    const limit = 50;

    useEffect(() => {
        // Fetch BNB Price
        fetch('https://api.binance.com/api/v3/ticker/price?symbol=BNBUSDT')
            .then(res => res.json())
            .then(data => {
                if (data.price) {
                    setBnbPrice(parseFloat(data.price));
                }
            })
            .catch(err => console.error('Failed to fetch BNB price:', err));
    }, []);

    useEffect(() => {
        setLoading(true);
        fetch(`/api/history?limit=${limit}&page=${page}`)
            .then(res => res.json())
            .then(data => {
                if (data.items && Array.isArray(data.items)) {
                    setHistory(data.items);
                    setTotalPages(data.pagination?.totalPages || 1);
                } else if (Array.isArray(data)) {
                    // Backwards compatibility
                    setHistory(data);
                } else {
                    console.error(data);
                    setHistory([]);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [page]);

    // Calculate Avg Price Stats
    const tokenStats = history.reduce((acc, item) => {
        // Only calculate for BUYs to get Avg Buy Cost
        if (item.type === 'BUY') {
            const symbol = item.tokenSymbol;
            if (!acc[symbol]) {
                acc[symbol] = { totalCost: 0, totalQty: 0, count: 0 };
            }
            // totalValue is BNB string, quantity is Token amount string
            acc[symbol].totalCost += parseFloat(item.totalValue || '0');
            acc[symbol].totalQty += parseFloat(item.quantity || '0');
            acc[symbol].count += 1;
        }
        return acc;
    }, {} as Record<string, { totalCost: number, totalQty: number, count: number }>);

    const formatDate = (dateStr: string) => {
        return new Intl.DateTimeFormat('zh-CN', {
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        }).format(new Date(dateStr));
    };

    const formatAddress = (addr: string) => {
        if (!addr) return '';
        return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    }

    // Format for Total Value BNB (secondary display)
    const formatBNBValue = (val: string | number | undefined | null) => {
        if (!val) return '0';
        const num = typeof val === 'string' ? parseFloat(val) : val;
        if (isNaN(num) || num === 0) return '0';

        if (num >= 1) {
            return num.toLocaleString(undefined, { maximumFractionDigits: 4 });
        }
        // For small BNB values, show reasonable precision
        return num.toFixed(6).replace(/\.?0+$/, '');
    };

    // Binance-style price display: full decimal precision for small numbers
    const formatPriceDisplay = (val: number) => {
        if (val === 0) return '0';

        // For prices >= 1, show with comma separators
        if (val >= 1) {
            return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 8 });
        }

        // For prices < 1, show full decimal precision (like Binance)
        // Determine how many significant digits we need
        const str = val.toFixed(20);
        const match = str.match(/^0\.(0*)([1-9]\d*)/);

        if (match) {
            const leadingZeros = match[1].length;
            // Show at least 6 significant digits after the first non-zero digit
            const precision = leadingZeros + 8;
            return val.toFixed(Math.min(precision, 15)).replace(/\.?0+$/, '');
        }

        return val.toFixed(10).replace(/\.?0+$/, '');
    };

    const formatQuantity = (val: string | number | undefined | null) => {
        if (!val) return '0';
        const num = typeof val === 'string' ? parseFloat(val) : val;
        if (isNaN(num) || num === 0) return '0';
        if (num < 0.0001) return formatPriceDisplay(num);
        if (num > 1000) return num.toLocaleString(undefined, { maximumFractionDigits: 2 });
        return num.toLocaleString(undefined, { maximumFractionDigits: 4 });
    };

    const formatCurrency = (val: number) => {
        if (val === 0) return '$0.00';
        if (val < 0.01) return '$' + formatPriceDisplay(val);
        return '$' + val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    return (
        <div className="p-5 flex flex-col gap-5" style={{ minHeight: 'calc(100vh - 49px)' }}>

            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-orbitron text-lg font-bold tracking-wide" style={{ color: '#F1F5F9' }}>
                        交易历史
                    </h1>
                    <p className="text-xs mt-1" style={{ color: '#334155' }}>
                        所有跟单记录 · 包含价格分析
                    </p>
                </div>
            </div>

            {/* Stats: Avg Buy Prices */}
            {Object.keys(tokenStats).length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {Object.entries(tokenStats).map(([symbol, stat]) => {
                        const totalCostBNB = stat.totalCost;
                        const totalCostUSD = bnbPrice ? totalCostBNB * bnbPrice : 0;
                        return (
                            <div
                                key={symbol}
                                className="relative rounded-2xl p-4 overflow-hidden group transition-all duration-200"
                                style={{
                                    background: 'rgba(13,18,33,0.9)',
                                    border: '1px solid rgba(255,255,255,0.06)',
                                }}
                                onMouseEnter={e => {
                                    const el = e.currentTarget as HTMLElement;
                                    el.style.borderColor = 'rgba(245,158,11,0.25)';
                                    el.style.boxShadow = '0 0 20px rgba(245,158,11,0.08)';
                                }}
                                onMouseLeave={e => {
                                    const el = e.currentTarget as HTMLElement;
                                    el.style.borderColor = 'rgba(255,255,255,0.06)';
                                    el.style.boxShadow = '';
                                }}
                            >
                                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.4), transparent)' }} />
                                <div className="font-orbitron text-xs font-semibold tracking-widest mb-2.5" style={{ color: '#334155', fontSize: '0.6rem' }}>
                                    {symbol} 买入花费
                                </div>
                                <div className="font-mono-num text-lg font-bold" style={{ color: '#F59E0B' }}>
                                    {bnbPrice ? formatCurrency(totalCostUSD) : `${formatBNBValue(totalCostBNB)} BNB`}
                                </div>
                                <div className="flex justify-between mt-2 font-mono text-xs" style={{ color: '#334155' }}>
                                    <span>{formatBNBValue(totalCostBNB)} BNB</span>
                                    <span>{stat.count} 笔</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* History Table */}
            <div
                className="rounded-2xl overflow-hidden flex flex-col flex-1"
                style={{ background: 'rgba(13,18,33,0.9)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
                {/* Table Header */}
                <div
                    className="flex items-center justify-between px-5 py-3.5 flex-shrink-0"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                >
                    <div className="flex items-center gap-2.5">
                        <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center"
                            style={{ background: 'rgba(34,211,238,0.10)', border: '1px solid rgba(34,211,238,0.2)' }}
                        >
                            <History className="w-3.5 h-3.5" style={{ color: '#22D3EE' }} />
                        </div>
                        <span className="text-sm font-semibold" style={{ color: '#E2E8F0' }}>历史记录</span>
                        <span className="text-xs" style={{ color: '#334155' }}>跟单流水账本</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <button
                            disabled={page === 1 || loading}
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            className="p-1.5 rounded-lg cursor-pointer transition-all disabled:opacity-30"
                            style={{
                                color: '#64748B',
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(255,255,255,0.06)',
                            }}
                            onMouseEnter={e => !e.currentTarget.disabled && ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.3)')}
                            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.06)')}
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="font-mono-num text-xs px-2" style={{ color: '#475569' }}>
                            {page} / {totalPages}
                        </span>
                        <button
                            disabled={page >= totalPages || loading}
                            onClick={() => setPage(p => p + 1)}
                            className="p-1.5 rounded-lg cursor-pointer transition-all disabled:opacity-30"
                            style={{
                                color: '#64748B',
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(255,255,255,0.06)',
                            }}
                            onMouseEnter={e => !e.currentTarget.disabled && ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,158,11,0.3)')}
                            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.06)')}
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto flex-1">
                    <table className="w-full text-xs">
                        <thead>
                            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.2)' }}>
                                {['时间', '延迟确认', '目标', '方向', '代币', '金额', '数量', '价格', '跟单价差', 'TX'].map(h => (
                                    <th
                                        key={h}
                                        className="px-3 py-3 text-left font-semibold whitespace-nowrap"
                                        style={{ color: '#334155', fontSize: '0.6rem', letterSpacing: '0.08em' }}
                                    >
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={10} className="py-12 text-center" style={{ color: '#334155' }}>
                                        <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                                        <div className="font-mono">Loading...</div>
                                    </td>
                                </tr>
                            ) : history.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className="py-12 text-center font-mono" style={{ color: '#1E293B' }}>
                                        _ no history
                                    </td>
                                </tr>
                            ) : history.map((item) => {
                                const totalValueBNB = parseFloat(item.totalValue || '0');
                                const totalValueUSD = bnbPrice ? totalValueBNB * bnbPrice : 0;
                                const priceBNB = parseFloat(item.price || '0') / 1e18;
                                const priceUSD = bnbPrice ? priceBNB * bnbPrice : 0;
                                const isBuy = item.type === 'BUY';

                                return (
                                    <tr
                                        key={item.id}
                                        className="transition-colors"
                                        style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(245,158,11,0.02)')}
                                        onMouseLeave={e => (e.currentTarget.style.background = '')}
                                    >
                                        {/* Time */}
                                        <td className="px-3 py-2.5 font-mono whitespace-nowrap" style={{ color: '#475569' }}>
                                            {formatDate(item.timestamp)}
                                        </td>
                                        {/* Confirmed At */}
                                        <td className="px-3 py-2.5 font-mono whitespace-nowrap" style={{ color: '#334155' }}>
                                            {item.confirmedAt ? formatDate(item.confirmedAt) : '-'}
                                        </td>
                                        {/* Target */}
                                        <td className="px-3 py-2.5 font-mono" style={{ color: '#475569' }}>
                                            {formatAddress(item.targetAddress)}
                                        </td>
                                        {/* Direction */}
                                        <td className="px-3 py-2.5">
                                            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded" style={{ background: isBuy ? 'rgba(16,185,129,0.08)' : 'rgba(139,92,246,0.08)' }}>
                                                {isBuy
                                                    ? <TrendingUp className="w-2.5 h-2.5" style={{ color: '#10B981' }} />
                                                    : <TrendingDown className="w-2.5 h-2.5" style={{ color: '#8B5CF6' }} />
                                                }
                                                <span className="font-mono font-bold" style={{ color: isBuy ? '#10B981' : '#8B5CF6', fontSize: '0.6rem', letterSpacing: '0.05em' }}>
                                                    {isBuy ? 'BUY' : 'SELL'}
                                                </span>
                                            </div>
                                        </td>
                                        {/* Token */}
                                        <td className="px-3 py-2.5">
                                            <div className="font-semibold" style={{ color: '#F1F5F9' }}>{item.tokenSymbol}</div>
                                            <div
                                                className="font-mono cursor-pointer transition-colors"
                                                style={{ color: '#334155', fontSize: '0.65rem' }}
                                                onClick={() => window.open(`https://bscscan.com/token/${item.tokenAddress}`, '_blank')}
                                                onMouseEnter={e => (e.currentTarget.style.color = '#F59E0B')}
                                                onMouseLeave={e => (e.currentTarget.style.color = '#334155')}
                                            >
                                                {formatAddress(item.tokenAddress)}
                                            </div>
                                        </td>
                                        {/* Total USD */}
                                        <td className="px-3 py-2.5 text-right">
                                            <div className="font-bold font-mono-num" style={{ color: '#F1F5F9' }}>
                                                {bnbPrice ? formatCurrency(totalValueUSD) : '-'}
                                            </div>
                                            <div className="font-mono" style={{ color: '#334155', fontSize: '0.65rem' }}>
                                                {formatBNBValue(totalValueBNB)} BNB
                                            </div>
                                        </td>
                                        {/* Quantity */}
                                        <td className="px-3 py-2.5 text-right font-mono-num" style={{ color: '#94A3B8' }}>
                                            {formatQuantity(item.quantity)}
                                        </td>
                                        {/* Price */}
                                        <td className="px-3 py-2.5 text-right">
                                            <div className="font-mono-num font-bold" style={{ color: '#F59E0B' }}>
                                                {bnbPrice ? formatPriceDisplay(priceUSD) : '-'}
                                            </div>
                                            <div className="font-mono" style={{ color: '#334155' }}>
                                                {formatPriceDisplay(priceBNB)} BNB
                                            </div>
                                        </td>
                                        {/* Price Diff / PnL */}
                                        <td className="px-3 py-2.5 text-right">
                                            {isBuy && item.priceDiff ? (
                                                <span
                                                    className="font-bold font-mono-num px-1.5 py-0.5 rounded"
                                                    style={{
                                                        color: item.isCheaper ? '#10B981' : '#EF4444',
                                                        background: item.isCheaper ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
                                                    }}
                                                >
                                                    {item.isCheaper ? '↓' : '↑'} {Math.abs(parseFloat(item.priceDiff)).toFixed(2)}%
                                                </span>
                                            ) : !isBuy && item.profitPercent ? (
                                                <div>
                                                    <div
                                                        className="font-bold font-mono-num"
                                                        style={{ color: item.isProfit ? '#10B981' : '#EF4444' }}
                                                    >
                                                        {item.isProfit ? '+' : '-'}{Math.abs(parseFloat(item.profitPercent)).toFixed(2)}%
                                                    </div>
                                                    <div className="font-mono" style={{ color: item.isProfit ? '#065F46' : '#7F1D1D', fontSize: '0.65rem' }}>
                                                        {item.isProfit ? '+' : ''}{parseFloat(item.profitAmount || '0').toFixed(4)} BNB
                                                    </div>
                                                </div>
                                            ) : (
                                                <span style={{ color: '#1E293B' }}>—</span>
                                            )}
                                        </td>
                                        {/* TX Hash */}
                                        <td className="px-3 py-2.5 text-center">
                                            <a
                                                href={`https://bscscan.com/tx/${item.txHash}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center w-6 h-6 rounded-lg transition-all"
                                                style={{ color: '#334155', background: 'rgba(255,255,255,0.03)' }}
                                                onMouseEnter={e => {
                                                    const el = e.currentTarget as HTMLElement;
                                                    el.style.color = '#F59E0B';
                                                    el.style.background = 'rgba(245,158,11,0.1)';
                                                }}
                                                onMouseLeave={e => {
                                                    const el = e.currentTarget as HTMLElement;
                                                    el.style.color = '#334155';
                                                    el.style.background = 'rgba(255,255,255,0.03)';
                                                }}
                                            >
                                                <ExternalLink className="w-3 h-3" />
                                            </a>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
