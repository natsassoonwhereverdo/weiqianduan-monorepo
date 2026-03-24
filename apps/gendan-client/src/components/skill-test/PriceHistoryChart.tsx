interface PricePoint {
  time: string;
  price: number;
}

interface PriceHistoryChartProps {
  data: PricePoint[];
}

/**
 * NFT 价格历史折线图组件（纯 SVG 实现，无额外依赖）
 */
export function PriceHistoryChart({ data }: PriceHistoryChartProps) {
  if (!data || data.length === 0) return null;

  const width = 560;
  const height = 120;
  const paddingX = 10;
  const paddingY = 10;

  const prices = data.map((d) => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const range = maxPrice - minPrice || 1;

  const toX = (i: number) => paddingX + (i / (data.length - 1)) * (width - paddingX * 2);
  const toY = (price: number) => paddingY + ((maxPrice - price) / range) * (height - paddingY * 2);

  const linePath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)},${toY(d.price).toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${toX(data.length - 1).toFixed(1)},${height} L ${toX(0).toFixed(1)},${height} Z`;

  const lastPoint = data[data.length - 1];
  const lastX = toX(data.length - 1);
  const lastY = toY(lastPoint.price);

  return (
    <div
      className="rounded-xl p-4"
      style={{
        background: '#0D1321',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold" style={{ color: '#E2E8F0' }}>
          📈 Price History
        </h3>
        <div className="flex gap-1">
          {['1D', '7D', '1M', 'All'].map((period) => (
            <button
              key={period}
              className="px-2 py-0.5 rounded text-xs transition-colors"
              style={{
                background: period === '7D' ? 'rgba(34,211,238,0.1)' : 'transparent',
                color: period === '7D' ? '#22D3EE' : '#475569',
                border: period === '7D' ? '1px solid rgba(34,211,238,0.2)' : '1px solid transparent',
              }}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <svg
          width="100%"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          style={{ display: 'block', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(34,211,238,0.3)" />
              <stop offset="100%" stopColor="rgba(34,211,238,0)" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[...Array(4)].map((_, i) => (
            <line
              key={i}
              x1={paddingX}
              y1={paddingY + (i * (height - paddingY * 2)) / 3}
              x2={width - paddingX}
              y2={paddingY + (i * (height - paddingY * 2)) / 3}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          ))}

          {/* Area fill */}
          <path d={areaPath} fill="url(#chartGradient)" />

          {/* Line */}
          <path d={linePath} fill="none" stroke="#22D3EE" strokeWidth="2" strokeLinejoin="round" />

          {/* Last point indicator */}
          <circle cx={lastX} cy={lastY} r="4" fill="#22D3EE" />
          <circle cx={lastX} cy={lastY} r="8" fill="rgba(34,211,238,0.2)" />
        </svg>

        {/* Price labels on Y axis */}
        <div
          className="absolute left-0 top-0 flex flex-col justify-between h-full"
          style={{ pointerEvents: 'none', opacity: 0.6 }}
        >
          <span className="text-xs" style={{ color: '#475569', fontSize: '0.6rem' }}>
            {maxPrice.toFixed(1)} ETH
          </span>
          <span className="text-xs" style={{ color: '#475569', fontSize: '0.6rem' }}>
            {minPrice.toFixed(1)} ETH
          </span>
        </div>
      </div>

      {/* X axis labels */}
      <div className="flex justify-between mt-1">
        {data
          .filter((_, i) => i % Math.floor(data.length / 5) === 0 || i === data.length - 1)
          .map((d, i) => (
            <span key={i} className="text-xs" style={{ color: '#334155', fontSize: '0.6rem' }}>
              {d.time}
            </span>
          ))}
      </div>
    </div>
  );
}
