import { useState } from 'react';
import { Eye, Heart, Tag } from 'lucide-react';

interface NFTInfoProps {
  collectionLabel: string;
  name: string;
  tokenId: string;
  owner: {
    address: string;
    avatar: string;
    views: string;
    favorites: number;
  };
  price: {
    eth: number;
    usd: number;
  };
  topBid: number;
  soldTime: string;
  creator: {
    name: string;
    avatar: string;
  };
  onBuyNow: () => void;
  onPlaceBid: () => void;
}

type TabKey = 'overview' | 'properties' | 'activity';

/**
 * NFT 详情页右侧信息组件
 * 包含：标题、价格、购买按钮、Tab 切换、创作者信息
 */
export function NFTInfo({
  collectionLabel,
  name,
  tokenId,
  owner,
  price,
  topBid,
  soldTime,
  creator,
  onBuyNow,
  onPlaceBid,
}: NFTInfoProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'properties', label: 'Properties' },
    { key: 'activity', label: 'Activity' },
  ];

  return (
    <div className="flex flex-col gap-4 min-w-0">
      {/* Collection Label */}
      <div className="flex items-center gap-2">
        <div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{
            background: 'rgba(34,211,238,0.08)',
            border: '1px solid rgba(34,211,238,0.2)',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#22D3EE' }} />
          <span className="text-xs font-medium" style={{ color: '#22D3EE' }}>{collectionLabel}</span>
        </div>
      </div>

      {/* Title */}
      <div>
        <h1
          className="font-orbitron text-2xl font-bold leading-tight tracking-wide"
          style={{ color: '#F1F5F9' }}
        >
          {name}
        </h1>
        <p className="text-xs mt-0.5" style={{ color: '#475569' }}>#{tokenId}</p>
      </div>

      {/* Owner + Stats */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #22D3EE, #A855F7)', border: '1px solid rgba(255,255,255,0.2)' }}
          >
            <span style={{ fontSize: '0.55rem', color: '#fff', fontWeight: 700 }}>
              {owner.avatar}
            </span>
          </div>
          <span className="text-xs" style={{ color: '#22D3EE' }}>{owner.address}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Eye size={12} color="#475569" />
            <span className="text-xs" style={{ color: '#64748B' }}>{owner.views} views</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Heart size={12} color="#475569" />
            <span className="text-xs" style={{ color: '#64748B' }}>{owner.favorites} favorites</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: 'rgba(255,255,255,0.05)' }} />

      {/* Price Section */}
      <div
        className="p-4 rounded-xl"
        style={{
          background: '#0D1321',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <p className="text-xs mb-2" style={{ color: '#475569', letterSpacing: '0.08em' }}>
          CURRENT PRICE
        </p>
        <div className="flex items-baseline gap-3">
          <span
            className="font-orbitron text-3xl font-bold"
            style={{
              color: '#F1F5F9',
              textShadow: '0 0 20px rgba(34,211,238,0.3)',
            }}
          >
            {price.eth.toFixed(2)} ETH
          </span>
          <span className="text-sm" style={{ color: '#475569' }}>
            (${price.usd.toLocaleString()})
          </span>
        </div>

        {/* Buy / Bid Buttons */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={onBuyNow}
            className="flex-1 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
              color: '#fff',
              boxShadow: '0 4px 20px rgba(124,58,237,0.3)',
            }}
          >
            🛒 Buy Now
          </button>
          <button
            onClick={onPlaceBid}
            className="flex-1 py-3 rounded-xl font-semibold text-sm transition-all hover:bg-opacity-10"
            style={{
              background: 'transparent',
              border: '1px solid rgba(34,211,238,0.3)',
              color: '#22D3EE',
            }}
          >
            📋 Place a Bid
          </button>
        </div>

        {/* Sub stats */}
        <div className="flex items-center gap-5 mt-3">
          <div className="flex items-center gap-1.5">
            <Tag size={11} color="#475569" />
            <span className="text-xs" style={{ color: '#475569' }}>Sold at {soldTime}</span>
          </div>
          <div className="h-3 w-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
          <div className="flex items-center gap-1.5">
            <span className="text-xs" style={{ color: '#475569' }}>
              Top Bid: <span style={{ color: '#22D3EE' }}>{topBid} ETH</span>
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-0 rounded-xl overflow-hidden"
        style={{ border: '1px solid rgba(255,255,255,0.06)', background: '#0D1321' }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className="flex-1 py-2.5 text-xs font-medium transition-all"
            style={{
              background: activeTab === tab.key ? 'rgba(34,211,238,0.1)' : 'transparent',
              color: activeTab === tab.key ? '#22D3EE' : '#475569',
              borderBottom: activeTab === tab.key ? '2px solid #22D3EE' : '2px solid transparent',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Creator Info (Overview Tab) */}
      {activeTab === 'overview' && (
        <div
          className="flex items-center gap-3 p-3 rounded-xl"
          style={{
            background: '#0D1321',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #A855F7, #22D3EE)',
              border: '2px solid rgba(168,85,247,0.3)',
            }}
          >
            <span className="text-xs font-bold text-white">{creator.avatar}</span>
          </div>
          <div>
            <p className="text-xs" style={{ color: '#475569' }}>Creator</p>
            <p className="text-sm font-semibold" style={{ color: '#E2E8F0' }}>{creator.name}</p>
          </div>
          <div className="ml-auto">
            <div
              className="px-3 py-1 rounded-full text-xs"
              style={{
                background: 'rgba(168,85,247,0.1)',
                border: '1px solid rgba(168,85,247,0.2)',
                color: '#A855F7',
              }}
            >
              Verified ✓
            </div>
          </div>
        </div>
      )}

      {/* Properties Tab */}
      {activeTab === 'properties' && (
        <div className="grid grid-cols-3 gap-2">
          {[
            { trait: 'Background', value: 'Cosmic', rarity: '12%' },
            { trait: 'Base', value: 'Crystal', rarity: '8%' },
            { trait: 'Glow', value: 'Cyan', rarity: '15%' },
            { trait: 'Shape', value: 'Diamond', rarity: '5%' },
            { trait: 'Aura', value: 'Purple', rarity: '10%' },
            { trait: 'Edition', value: 'Limited', rarity: '3%' },
          ].map((prop) => (
            <div
              key={prop.trait}
              className="flex flex-col items-center gap-1 p-3 rounded-xl text-center"
              style={{
                background: 'rgba(34,211,238,0.05)',
                border: '1px solid rgba(34,211,238,0.15)',
              }}
            >
              <span className="text-xs" style={{ color: '#22D3EE', fontSize: '0.6rem', letterSpacing: '0.06em' }}>
                {prop.trait.toUpperCase()}
              </span>
              <span className="text-xs font-semibold" style={{ color: '#E2E8F0' }}>{prop.value}</span>
              <span className="text-xs" style={{ color: '#10B981', fontSize: '0.6rem' }}>{prop.rarity} have this</span>
            </div>
          ))}
        </div>
      )}

      {/* Activity Tab */}
      {activeTab === 'activity' && (
        <div className="flex flex-col gap-2">
          {[
            { event: 'Sale', price: '3.5 ETH', from: '0x1a2b...', to: '@CryptoArtist', time: '2h ago' },
            { event: 'Bid', price: '3.2 ETH', from: '0x3c4d...', to: '-', time: '4h ago' },
            { event: 'Listed', price: '4.0 ETH', from: '@PixelWarrior', to: '-', time: '1d ago' },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
              style={{ background: '#0D1321', border: '1px solid rgba(255,255,255,0.04)' }}
            >
              <div
                className="px-2 py-0.5 rounded text-xs flex-shrink-0"
                style={{
                  background: item.event === 'Sale' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                  color: item.event === 'Sale' ? '#10B981' : '#F59E0B',
                  border: `1px solid ${item.event === 'Sale' ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.2)'}`,
                }}
              >
                {item.event}
              </div>
              <span className="text-xs font-semibold flex-1" style={{ color: '#22D3EE' }}>{item.price}</span>
              <span className="text-xs" style={{ color: '#475569' }}>{item.from} → {item.to}</span>
              <span className="text-xs flex-shrink-0" style={{ color: '#334155' }}>{item.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
