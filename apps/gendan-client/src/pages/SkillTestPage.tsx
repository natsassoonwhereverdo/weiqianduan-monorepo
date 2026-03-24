import { useState } from 'react';

// ─── Figma Assets (from Figma MCP Server localhost:3845) ────────────────────
const imgBackgroundShadow = 'http://localhost:3845/assets/556c5924ccfcf1ca9ff123e82542b400fb75f30c.png';
const imgImage            = 'http://localhost:3845/assets/4c54c1dc3f7cdd27cf323db9f914a68cf9c5f1b6.png';
const imgImage1           = 'http://localhost:3845/assets/06a8aa4239dab58c161a8362c305ee7775dfdfbb.png';
const imgImage2           = 'http://localhost:3845/assets/e9db604648569e43a84a423fbb8e299b789ad244.png';
const imgImage3           = 'http://localhost:3845/assets/7ad30a651f55b477866cb52ca444330374218b67.png';
const imgImage4           = 'http://localhost:3845/assets/823274b52748168dc4e8bac68ccc53aa079602a9.png';
const imgContainer        = 'http://localhost:3845/assets/d945cb4bf1b8fd0c55d50c253409b74a8a311d13.svg';
const imgContainer1       = 'http://localhost:3845/assets/4df311b771161d84a8934f13ebb1deef19fcd3a0.svg';
const imgContainer2       = 'http://localhost:3845/assets/275737a9355c03990ec9ab5af867007a0395ba42.svg';
const imgContainer3       = 'http://localhost:3845/assets/51616c5d501cb5c464da92ba0a6c1697e3df8fa2.svg';
const imgContainer4       = 'http://localhost:3845/assets/3fcb13d600df4232caecbb63a0a0add72cca1e1f.svg';
const imgContainer5       = 'http://localhost:3845/assets/600705f038258b7a68724bba2676dd7e61a2fd21.svg';
const imgContainer6       = 'http://localhost:3845/assets/38531896fd49582c7918838d6757d82cd15767ed.svg';
const imgContainer7       = 'http://localhost:3845/assets/9c4259b540e6afb8cf75d5e78a4ca5c6fdeda992.svg';
const imgContainer8       = 'http://localhost:3845/assets/21c4d6c9ae5809c97c92a5756d5845d071e8bfbd.svg';
const imgContainer9       = 'http://localhost:3845/assets/fe7671dee8c1dac15a4dd50aa8d7f7d57c9632f9.svg';
const imgBackgroundBorder = 'http://localhost:3845/assets/ed9b86e70bf7a3f60f9b578908f1cf81d36bd843.svg';
const imgContainer10      = 'http://localhost:3845/assets/fc7bd8090cadc693fffb8df481237db5e6424405.svg';
const imgVector           = 'http://localhost:3845/assets/33ae47ca95fcc70375711dee2d9b655ab414ca8b.svg';
const imgVector1          = 'http://localhost:3845/assets/a5c87928a70d3c1b152b03549410f60f47f24d8c.svg';
const imgContainer11      = 'http://localhost:3845/assets/cf94b105c8edf7da96fecab883b46d9a7c7950bc.svg';
const imgContainer12      = 'http://localhost:3845/assets/7d818dca76222c7b57fa56b9b0e8e16242b08a81.svg';
const imgContainer13      = 'http://localhost:3845/assets/992d8b16142657a0bdab53f617ebe2eba32c28cb.svg';
const imgContainer14      = 'http://localhost:3845/assets/eb375cf872af841f678840766a7939a04adfe859.svg';
const imgContainer15      = 'http://localhost:3845/assets/a9e456f54cfc7968bc3e18ecee6a174a549f06f8.svg';

type TabKey = 'Overview' | 'Properties' | 'Activity';

// ─── Page Component ────────────────────────────────────────────────────────────

/**
 * Skill 测试页面
 * 基于 Figma 设计稿 1:1 实现
 * Design: https://www.figma.com/design/1JTa1gsvQkYPYCE7HtKwmK/Untitled?node-id=1-2
 */
export function SkillTestPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('Overview');
  const [descOpen, setDescOpen] = useState(true);

  return (
    <div className="relative min-h-screen" style={{ background: '#101322', fontFamily: 'Inter, sans-serif' }}>

      {/* ─── Navbar ──────────────────────────────────────────────────────────── */}
      <div
        className="sticky top-0 z-50 flex items-center justify-between px-10 py-3"
        style={{
          backdropFilter: 'blur(6px)',
          background: 'rgba(16,19,34,0.8)',
          borderBottom: '1px solid #282b39',
        }}
      >
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center size-8">
              <img alt="" className="w-[22.5px] h-[25px] object-contain" src={imgContainer13} />
            </div>
            <span className="text-white font-bold text-[18px] tracking-[-0.27px]">NFT Market</span>
          </div>
          <div
            className="flex items-center w-64 h-10 rounded-lg overflow-hidden"
            style={{ background: '#1a1d30', boxShadow: '0 0 0 1px #282b39' }}
          >
            <div className="flex items-center justify-center pl-4 shrink-0">
              <img alt="" className="size-[18px] object-contain" src={imgContainer14} />
            </div>
            <input
              className="flex-1 bg-transparent px-2 text-[14px] outline-none placeholder:text-[#9da1b9]"
              style={{ color: '#9da1b9' }}
              placeholder="Search items, collections"
            />
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-8">
            {['Explore', 'Stats', 'Resources', 'Create'].map((link) => (
              <a key={link} href="#" className="text-[14px] font-medium" style={{ color: '#cbd5e1' }}>
                {link}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              className="flex items-center justify-center h-10 px-4 rounded-lg text-white font-bold text-[14px]"
              style={{ background: '#1337ec' }}
            >
              Connect Wallet
            </button>
            <button
              className="flex items-center justify-center size-10 rounded-full overflow-hidden"
              style={{ background: '#1a1d30' }}
            >
              <img alt="" className="size-5 object-contain" src={imgContainer15} />
            </button>
          </div>
        </div>
      </div>

      {/* ─── Main Content ────────────────────────────────────────────────────── */}
      <div className="max-w-[1280px] mx-auto px-12 pt-12 pb-[52px] flex flex-col gap-8">

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2">
          {['Home', '/', 'Collections', '/', 'Abstract World'].map((item, i) => (
            <span
              key={i}
              className="text-[14px] font-medium"
              style={{ color: item === 'Abstract World' ? '#fff' : '#9da1b9' }}
            >
              {item}
            </span>
          ))}
        </div>

        {/* Two-Column Layout */}
        <div className="flex gap-16 items-start">

          {/* ── Left Column: Artwork ──────────────────────────────────────── */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">

            {/* NFT Artwork Card */}
            <div
              className="relative aspect-square w-full rounded-2xl overflow-hidden"
              style={{
                background: '#1a1d30',
                boxShadow:
                  '0 0 0 1px rgba(255,255,255,0.1), 0 25px 50px -12px rgba(0,0,0,0.2)',
              }}
            >
              <img
                alt=""
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                src={imgBackgroundShadow}
              />
              {/* Chain icon */}
              <div
                className="absolute top-4 left-4 flex items-center justify-center size-8 rounded-full"
                style={{ backdropFilter: 'blur(6px)', background: 'rgba(0,0,0,0.4)' }}
              >
                <img alt="" className="w-[9.75px] h-[13.5px] object-contain" src={imgContainer1} />
              </div>
              {/* Favorite */}
              <button
                className="absolute top-4 right-4 flex items-center justify-center size-10 rounded-full"
                style={{ backdropFilter: 'blur(6px)', background: 'rgba(0,0,0,0.4)' }}
              >
                <img alt="" className="w-5 h-[18.35px] object-contain" src={imgContainer} />
              </button>
            </div>

            {/* Description Accordion */}
            <div
              className="rounded-xl overflow-hidden"
              style={{ background: '#1a1d30', border: '1px solid #282b39' }}
            >
              <button
                className="w-full flex items-center justify-between px-4 py-4"
                style={{ borderBottom: descOpen ? '1px solid #282b39' : 'none' }}
                onClick={() => setDescOpen(!descOpen)}
              >
                <div className="flex items-center gap-2">
                  <img alt="" className="w-4 h-[14px] object-contain" src={imgContainer2} />
                  <span className="font-semibold text-[16px]" style={{ color: '#f1f5f9' }}>
                    Description
                  </span>
                </div>
                <img
                  alt=""
                  className="w-3 h-[7.4px] object-contain transition-transform"
                  style={{ transform: descOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  src={imgContainer3}
                />
              </button>
              {descOpen && (
                <div className="px-4 pb-4 pt-[14.75px] flex flex-col gap-[7px]">
                  <p className="text-[14px] leading-[22.75px]" style={{ color: '#9da1b9' }}>
                    Cosmic Dreams #404 is part of the Abstract World collection. A unique
                    exploration of digital space and color theory, generated algorithmically on
                    the blockchain. This piece represents the intersection of chaos and order.
                  </p>
                  <p className="text-[14px] leading-[22.75px]" style={{ color: '#9da1b9' }}>
                    Created by{' '}
                    <a href="#" className="text-[#1337ec]">PixelMaster</a>.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ── Right Column: Info & Actions ──────────────────────────────── */}
          <div className="flex-1 flex flex-col min-w-0">

            {/* Header */}
            <div className="flex flex-col gap-4 pb-8">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-[3.5px] pr-4">
                  <p className="font-medium text-[16px]" style={{ color: '#1337ec' }}>
                    Abstract World Collection
                  </p>
                  <h1
                    className="font-black text-[48px] leading-[1] tracking-[-1.2px]"
                    style={{ color: '#fff' }}
                  >
                    Cosmic Dreams<br />#404
                  </h1>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button className="flex items-center justify-center p-[9px] rounded-lg" style={{ border: '1px solid #282b39' }}>
                    <img alt="" className="w-[18px] h-5 object-contain" src={imgContainer4} />
                  </button>
                  <button className="flex items-center justify-center p-[9px] rounded-lg" style={{ border: '1px solid #282b39' }}>
                    <img alt="" className="w-4 h-1 object-contain" src={imgContainer5} />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                >
                  <span className="text-[14px]" style={{ color: '#9da1b9' }}>Owned by</span>
                  <span className="font-bold text-[14px] text-white">@CryptoArtist</span>
                </div>
                <div className="flex items-center gap-1">
                  <img alt="" className="w-[16.5px] h-[11.25px] object-contain" src={imgContainer6} />
                  <span className="text-[14px]" style={{ color: '#9da1b9' }}>1.2k views</span>
                </div>
                <div className="flex items-center gap-1">
                  <img alt="" className="w-[15px] h-[13.762px] object-contain" src={imgContainer7} />
                  <span className="text-[14px]" style={{ color: '#9da1b9' }}>245 favorites</span>
                </div>
              </div>
            </div>

            {/* Price & Bid Section */}
            <div className="pb-8">
              <div
                className="flex flex-col gap-2 p-[25px] rounded-xl"
                style={{
                  background: '#1a1d30',
                  border: '1px solid #282b39',
                  boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)',
                }}
              >
                <p className="text-[14px] font-medium" style={{ color: '#9da1b9' }}>Current Price</p>
                <div className="flex items-end gap-3">
                  <span className="font-black text-[36px] leading-[40px] text-white">3.50 ETH</span>
                  <span className="font-medium text-[18px] pb-1" style={{ color: '#9da1b9' }}>($6,245.32)</span>
                </div>
                <div className="flex gap-4 py-4">
                  <button
                    className="relative flex items-center justify-center gap-2 h-14 w-[246px] rounded-xl"
                    style={{ background: '#1337ec' }}
                  >
                    <div
                      className="absolute inset-0 rounded-xl"
                      style={{
                        boxShadow:
                          '0 10px 15px -3px rgba(19,55,236,0.25), 0 4px 6px -4px rgba(19,55,236,0.25)',
                      }}
                    />
                    <img alt="" className="w-[19px] h-[18px] object-contain relative" src={imgContainer8} />
                    <span className="font-bold text-[18px] text-white relative">Buy Now</span>
                  </button>
                  <button
                    className="flex items-center justify-center gap-2 h-14 w-[248px] rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #282b39' }}
                  >
                    <img alt="" className="w-[18px] h-[19px] object-contain" src={imgContainer9} />
                    <span className="font-bold text-[18px] text-white">Place a Bid</span>
                  </button>
                </div>
                <div
                  className="flex items-center justify-between pt-4"
                  style={{ borderTop: '1px solid #282b39' }}
                >
                  <div className="flex gap-1 text-[14px]">
                    <span style={{ color: '#9da1b9' }}>Sale ends in </span>
                    <span className="font-semibold text-white">12h 43m 20s</span>
                  </div>
                  <span className="text-[14px]" style={{ color: '#9da1b9' }}>
                    Top Bid: <span className="font-semibold text-white">3.2 ETH</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div>
              <div className="pb-px mb-6" style={{ borderBottom: '1px solid #282b39' }}>
                <div className="flex gap-8">
                  {(['Overview', 'Properties', 'Activity'] as TabKey[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className="pb-[14px] text-[14px]"
                      style={{
                        fontWeight: activeTab === tab ? 700 : 500,
                        color: activeTab === tab ? '#1337ec' : '#9da1b9',
                        borderBottom: activeTab === tab ? '2px solid #1337ec' : '2px solid transparent',
                      }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {activeTab === 'Overview' && (
                <>
                  {/* Creator Card */}
                  <div className="mb-6">
                    <div
                      className="flex items-center gap-4 p-[17px] rounded-xl"
                      style={{ background: 'rgba(26,29,48,0.5)', border: '1px solid #282b39' }}
                    >
                      <div className="relative shrink-0">
                        <div className="size-12 rounded-full overflow-hidden">
                          <img alt="" className="w-full h-full object-cover" src={imgImage} />
                        </div>
                        <img
                          alt=""
                          className="absolute -bottom-1 -right-1 w-[15.458px] h-[13.688px]"
                          src={imgBackgroundBorder}
                        />
                      </div>
                      <div className="flex flex-col">
                        <span
                          className="font-semibold text-[12px] uppercase tracking-[0.6px]"
                          style={{ color: '#9da1b9' }}
                        >
                          Creator
                        </span>
                        <span className="font-bold text-[16px] text-white">PixelMaster</span>
                      </div>
                    </div>
                  </div>

                  {/* Price History */}
                  <div className="flex flex-col gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <img alt="" className="w-[22px] h-3 object-contain" src={imgContainer10} />
                      <span className="font-bold text-[18px] text-white">Price History</span>
                    </div>
                    <div
                      className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl p-[17px]"
                      style={{ background: '#1a1d30', border: '1px solid #282b39' }}
                    >
                      <div className="absolute top-6 left-4 text-[12px] font-bold" style={{ color: '#9da1b9' }}>
                        Avg. Price
                      </div>
                      <div className="flex items-start justify-center pr-[93px] size-full">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className="flex-1 h-full"
                            style={{ borderRight: '1px solid rgba(255,255,255,0.05)' }}
                          />
                        ))}
                      </div>
                      <div className="absolute inset-4 top-8 right-[93px]">
                        <div className="relative w-full h-full">
                          <img
                            alt=""
                            className="absolute inset-[20%_0_0_0] w-full"
                            src={imgVector}
                            style={{ objectFit: 'fill' }}
                          />
                          <img
                            alt=""
                            className="absolute inset-[20%_0] w-full"
                            src={imgVector1}
                            style={{ objectFit: 'fill' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Offers */}
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <img alt="" className="w-[18px] h-[10px] object-contain" src={imgContainer11} />
                      <span className="font-bold text-[18px] text-white">Offers</span>
                    </div>
                    <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #282b39' }}>
                      <div style={{ background: 'rgba(255,255,255,0.05)' }}>
                        <div className="flex">
                          {[
                            { label: 'Price', w: 115 },
                            { label: 'USD Price', w: 134 },
                            { label: 'From', w: 171 },
                            { label: 'Expiration', w: 135, right: true },
                          ].map((col) => (
                            <div
                              key={col.label}
                              className="px-4 py-3"
                              style={{ width: col.w, textAlign: col.right ? 'right' : 'left', flexShrink: 0 }}
                            >
                              <span className="font-bold text-[14px]" style={{ color: '#9da1b9' }}>
                                {col.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {[
                        { price: '3.2 ETH', usd: '$5,720.10', from: 'Collector_88', exp: 'in 3 hours' },
                        { price: '3.0 ETH', usd: '$5,350.50', from: '0x8a...4b2d', exp: 'in 1 day' },
                        { price: '2.8 ETH', usd: '$4,995.20', from: 'WhaleWatcher', exp: 'in 2 days' },
                      ].map((row, i) => (
                        <div
                          key={i}
                          className="flex"
                          style={{ borderTop: i > 0 ? '1px solid #282b39' : undefined }}
                        >
                          <div className="px-4 py-3" style={{ width: 115, flexShrink: 0 }}>
                            <span className="font-bold text-[14px] text-white">{row.price}</span>
                          </div>
                          <div className="px-4 py-3" style={{ width: 134, flexShrink: 0 }}>
                            <span className="text-[14px]" style={{ color: '#9da1b9' }}>{row.usd}</span>
                          </div>
                          <div className="px-4 py-3" style={{ width: 171, flexShrink: 0 }}>
                            <span className="text-[14px]" style={{ color: '#1337ec' }}>{row.from}</span>
                          </div>
                          <div className="px-4 py-3 text-right" style={{ width: 135, flexShrink: 0 }}>
                            <span className="text-[14px]" style={{ color: '#9da1b9' }}>{row.exp}</span>
                          </div>
                        </div>
                      ))}
                      <div
                        className="flex justify-center py-3"
                        style={{ background: 'rgba(255,255,255,0.05)', borderTop: '1px solid #282b39' }}
                      >
                        <button className="font-bold text-[14px]" style={{ color: '#9da1b9' }}>
                          View All Offers
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'Properties' && (
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { trait: 'Background', value: 'Cosmic', rarity: '12%' },
                    { trait: 'Base', value: 'Crystal', rarity: '8%' },
                    { trait: 'Glow', value: 'Electric Blue', rarity: '15%' },
                    { trait: 'Shape', value: 'Diamond', rarity: '5%' },
                    { trait: 'Aura', value: 'Deep Purple', rarity: '10%' },
                    { trait: 'Edition', value: 'Genesis', rarity: '3%' },
                  ].map((p) => (
                    <div
                      key={p.trait}
                      className="flex flex-col items-center gap-1 p-3 rounded-xl text-center"
                      style={{
                        background: 'rgba(19,55,236,0.08)',
                        border: '1px solid rgba(19,55,236,0.25)',
                      }}
                    >
                      <span className="text-[11px] uppercase tracking-[0.06em]" style={{ color: '#1337ec' }}>
                        {p.trait}
                      </span>
                      <span className="font-bold text-[14px] text-white">{p.value}</span>
                      <span className="text-[11px]" style={{ color: '#9da1b9' }}>{p.rarity} have this</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'Activity' && (
                <div className="flex flex-col gap-2">
                  {[
                    { event: 'Sale', price: '3.5 ETH', from: '0x1a2b...', to: '@CryptoArtist', time: '2h ago' },
                    { event: 'Bid', price: '3.2 ETH', from: 'Collector_88', to: '-', time: '4h ago' },
                    { event: 'Listed', price: '4.0 ETH', from: '@PixelMaster', to: '-', time: '1d ago' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl"
                      style={{ background: '#1a1d30', border: '1px solid #282b39' }}
                    >
                      <span
                        className="shrink-0 px-2 py-0.5 rounded text-[12px] font-semibold"
                        style={{
                          background: item.event === 'Sale' ? 'rgba(19,55,236,0.12)' : 'rgba(255,255,255,0.05)',
                          color: item.event === 'Sale' ? '#1337ec' : '#9da1b9',
                          border: `1px solid ${item.event === 'Sale' ? 'rgba(19,55,236,0.25)' : '#282b39'}`,
                        }}
                      >
                        {item.event}
                      </span>
                      <span className="font-bold text-[14px] text-white flex-1">{item.price}</span>
                      <span className="text-[14px]" style={{ color: '#9da1b9' }}>
                        {item.from} → {item.to}
                      </span>
                      <span className="text-[14px] shrink-0" style={{ color: '#9da1b9' }}>{item.time}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─── More from This Collection ──────────────────────────────────── */}
        <div className="flex flex-col gap-8 pt-12">
          <div className="flex items-end justify-between">
            <h2 className="font-bold text-[24px] leading-[32px] text-white">
              More from this collection
            </h2>
            <a
              href="#"
              className="flex items-center gap-1 font-bold text-[16px]"
              style={{ color: '#1337ec' }}
            >
              View Collection
              <img alt="" className="size-3 object-contain" src={imgContainer12} />
            </a>
          </div>

          <div className="grid grid-cols-4 gap-6">
            {[
              { name: 'Cosmic Dreams #405', label: 'Price',   value: '3.1 ETH', img: imgImage1 },
              { name: 'Cosmic Dreams #406', label: 'Price',   value: '4.0 ETH', img: imgImage2 },
              { name: 'Cosmic Dreams #407', label: 'Top Bid', value: '2.9 ETH', img: imgImage3 },
              { name: 'Cosmic Dreams #408', label: 'Price',   value: '3.4 ETH', img: imgImage4 },
            ].map((card) => (
              <div
                key={card.name}
                className="flex flex-col overflow-hidden rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                style={{ background: '#1a1d30', border: '1px solid #282b39' }}
              >
                <div className="aspect-square w-full overflow-hidden relative">
                  <img
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                    src={card.img}
                  />
                </div>
                <div className="flex flex-col gap-3 p-4">
                  <h3 className="font-bold text-[16px] text-white leading-[24px]">{card.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[12px]" style={{ color: '#9da1b9' }}>
                      {card.label}
                    </span>
                    <span className="font-bold text-[14px] text-white">{card.value}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Footer ─────────────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-between px-10 py-8"
        style={{ background: '#101322', borderTop: '1px solid #282b39' }}
      >
        <span className="text-[14px]" style={{ color: '#9da1b9' }}>
          © 2023 NFT Market. All rights reserved.
        </span>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms of Service'].map((link) => (
            <a key={link} href="#" className="text-[14px]" style={{ color: '#9da1b9' }}>
              {link}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
