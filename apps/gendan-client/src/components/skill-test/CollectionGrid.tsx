interface CollectionItem {
  id: string;
  name: string;
  price: number;
  topBid: number;
  gradient: string;
}

interface CollectionGridProps {
  items: CollectionItem[];
  collectionName: string;
  onViewAll: () => void;
}

/**
 * "More from this collection" 藏品网格组件
 */
export function CollectionGrid({ items, collectionName: _collectionName, onViewAll }: CollectionGridProps) {
  return (
    <div className="mt-2">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold" style={{ color: '#E2E8F0' }}>
          More from this collection
        </h2>
        <button
          onClick={onViewAll}
          className="text-xs font-medium transition-opacity hover:opacity-70"
          style={{ color: '#22D3EE' }}
        >
          View Collection →
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="group cursor-pointer rounded-xl overflow-hidden transition-all hover:-translate-y-1"
            style={{
              background: '#0D1321',
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              transition: 'all 0.2s ease',
            }}
          >
            {/* Thumbnail */}
            <div
              className="w-full flex items-center justify-center"
              style={{
                aspectRatio: '1 / 1',
                background: item.gradient,
                position: 'relative',
              }}
            >
              {/* Abstract geometric art placeholder */}
              <svg viewBox="0 0 100 100" className="w-3/5 h-3/5" style={{ opacity: 0.85 }}>
                <defs>
                  <linearGradient id={`grad-${item.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
                  </linearGradient>
                </defs>
                {/* Different shapes per item */}
                {parseInt(item.id) % 4 === 0 && (
                  <polygon points="50,10 90,70 10,70" fill={`url(#grad-${item.id})`} />
                )}
                {parseInt(item.id) % 4 === 1 && (
                  <rect x="15" y="15" width="70" height="70" rx="10" fill={`url(#grad-${item.id})`} transform="rotate(15 50 50)" />
                )}
                {parseInt(item.id) % 4 === 2 && (
                  <polygon points="50,10 85,40 72,80 28,80 15,40" fill={`url(#grad-${item.id})`} />
                )}
                {parseInt(item.id) % 4 === 3 && (
                  <polygon points="50,10 70,35 90,50 70,65 50,90 30,65 10,50 30,35" fill={`url(#grad-${item.id})`} />
                )}
              </svg>

              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(0,0,0,0.5)' }}
              >
                <span className="text-xs font-medium" style={{ color: '#fff' }}>View</span>
              </div>
            </div>

            {/* Item Info */}
            <div className="p-3">
              <p className="text-xs font-semibold truncate" style={{ color: '#E2E8F0' }}>{item.name}</p>
              <div className="flex items-center justify-between mt-1.5">
                <div>
                  <p style={{ fontSize: '0.55rem', color: '#334155', letterSpacing: '0.06em' }}>TOP BID</p>
                  <p className="text-xs font-semibold" style={{ color: '#22D3EE' }}>{item.topBid} ETH</p>
                </div>
                <div className="text-right">
                  <p style={{ fontSize: '0.55rem', color: '#334155', letterSpacing: '0.06em' }}>PRICE</p>
                  <p className="text-xs font-semibold" style={{ color: '#94A3B8' }}>{item.price} ETH</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
