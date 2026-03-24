interface Offer {
  price: number;
  floorDiff: string;
  from: string;
  expiration: string;
}

interface OffersTableProps {
  offers: Offer[];
}

/**
 * NFT Offers 报价列表组件
 */
export function OffersTable({ offers }: OffersTableProps) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: '#0D1321',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#E2E8F0' }}>
          <span>≡</span> Offers
        </h3>
        <span className="text-xs" style={{ color: '#475569' }}>{offers.length} total</span>
      </div>

      {/* Table Header */}
      <div
        className="grid grid-cols-4 px-4 py-2"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
      >
        {['Price', 'Floor Diff', 'From', 'Expiration'].map((col) => (
          <span key={col} className="text-xs" style={{ color: '#334155', fontSize: '0.6rem', letterSpacing: '0.08em' }}>
            {col.toUpperCase()}
          </span>
        ))}
      </div>

      {/* Table Rows */}
      {offers.map((offer, i) => (
        <div
          key={i}
          className="grid grid-cols-4 px-4 py-2.5 items-center transition-colors hover:bg-white/[0.02] cursor-pointer"
          style={{ borderBottom: i < offers.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none' }}
        >
          <span className="text-sm font-semibold" style={{ color: '#22D3EE' }}>
            {offer.price.toFixed(3)} ETH
          </span>
          <span className="text-xs" style={{ color: '#10B981' }}>{offer.floorDiff}</span>
          <button className="text-xs text-left transition-opacity hover:opacity-80" style={{ color: '#A855F7' }}>
            {offer.from}
          </button>
          <span className="text-xs" style={{ color: '#475569' }}>{offer.expiration}</span>
        </div>
      ))}

      {/* View All */}
      <div className="px-4 py-2.5" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <button
          className="w-full text-xs font-medium py-1.5 rounded-lg transition-colors hover:bg-white/[0.03]"
          style={{ color: '#475569' }}
        >
          View All Offers →
        </button>
      </div>
    </div>
  );
}
