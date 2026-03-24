import { Heart, Share2, MoreHorizontal, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface NFTImageProps {
  tokenId: string;
  collectionName: string;
  description: string;
}

/**
 * NFT 详情页左侧图片区域组件
 * 包含：NFT 图片、收藏按钮、描述折叠区
 */
export function NFTImage({ tokenId, collectionName, description }: NFTImageProps) {
  const [liked, setLiked] = useState(false);
  const [descExpanded, setDescExpanded] = useState(true);

  return (
    <div className="flex flex-col gap-4 min-w-0">
      {/* NFT Image Card */}
      <div
        className="relative rounded-2xl overflow-hidden w-full"
        style={{
          background: 'linear-gradient(135deg, #0D1B2A 0%, #1A0D2E 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          aspectRatio: '1 / 1',
          boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
        }}
      >
        {/* Top Badge */}
        <div
          className="absolute top-3 left-3 z-10 w-8 h-8 rounded-lg flex items-center justify-center"
          style={{
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <span className="text-xs font-bold" style={{ color: '#94A3B8' }}>#{tokenId}</span>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 z-10 flex gap-2">
          <button
            onClick={() => setLiked(!liked)}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
            style={{
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(8px)',
              border: `1px solid ${liked ? 'rgba(244,63,94,0.4)' : 'rgba(255,255,255,0.12)'}`,
            }}
          >
            <Heart
              size={14}
              fill={liked ? '#F43F5E' : 'none'}
              stroke={liked ? '#F43F5E' : '#94A3B8'}
            />
          </button>
          <button
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
            style={{
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <Share2 size={14} color="#94A3B8" />
          </button>
          <button
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
            style={{
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <MoreHorizontal size={14} color="#94A3B8" />
          </button>
        </div>

        {/* NFT Artwork - 3D geometric shape (SVG representation) */}
        <div className="w-full h-full flex items-center justify-center p-8">
          <svg viewBox="0 0 300 300" className="w-full h-full" style={{ maxWidth: 320 }}>
            <defs>
              <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(139,92,246,0.3)" />
                <stop offset="100%" stopColor="rgba(7,11,20,0)" />
              </radialGradient>
              <linearGradient id="faceTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#67E8F9" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
              <linearGradient id="faceLeft" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0E7490" />
                <stop offset="100%" stopColor="#164E63" />
              </linearGradient>
              <linearGradient id="faceRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
              <linearGradient id="shadow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(0,0,0,0.8)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.2)" />
              </linearGradient>
            </defs>

            {/* Background glow */}
            <ellipse cx="150" cy="200" rx="120" ry="60" fill="url(#bgGlow)" />

            {/* Shadow on ground */}
            <ellipse cx="150" cy="240" rx="80" ry="20" fill="url(#shadow)" opacity="0.5" />

            {/* 3D Geometric Diamond Shape */}
            {/* Top face */}
            <polygon
              points="150,60 220,140 150,180 80,140"
              fill="url(#faceTop)"
              opacity="0.95"
            />
            {/* Left face */}
            <polygon
              points="80,140 150,180 150,250 80,200"
              fill="url(#faceLeft)"
              opacity="0.9"
            />
            {/* Right face */}
            <polygon
              points="220,140 150,180 150,250 220,200"
              fill="url(#faceRight)"
              opacity="0.85"
            />
            {/* Bottom connector */}
            <polygon
              points="80,200 150,250 220,200 150,230"
              fill="rgba(0,0,0,0.4)"
            />

            {/* Edge highlights */}
            <line x1="150" y1="60" x2="150" y2="180" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
            <line x1="80" y1="140" x2="220" y2="140" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />

            {/* Inner diamond detail */}
            <polygon
              points="150,90 200,140 150,160 100,140"
              fill="none"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="0.5"
            />
          </svg>
        </div>
      </div>

      {/* Description Section */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          background: '#0D1321',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <button
          className="w-full flex items-center justify-between px-4 py-3"
          onClick={() => setDescExpanded(!descExpanded)}
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium" style={{ color: '#E2E8F0' }}>Description</span>
          </div>
          <ChevronDown
            size={14}
            color="#475569"
            style={{
              transform: descExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease',
            }}
          />
        </button>

        {descExpanded && (
          <div className="px-4 pb-4" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
            <div className="flex items-center gap-2 mt-3 mb-2">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #22D3EE, #A855F7)' }}
              >
                <span className="text-xs" style={{ color: '#fff', fontSize: '0.55rem', fontWeight: 700 }}>
                  {collectionName[0]}
                </span>
              </div>
              <span className="text-xs font-medium" style={{ color: '#22D3EE' }}>{collectionName}</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>
              {description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
