import { useEffect, useState } from 'react';
import { Trash2, Edit2, Plus, RefreshCw, Check, X } from 'lucide-react';

interface TargetAddress {
    id: number;
    address: string;
    nickname: string | null;
    enabled: boolean;
    createdAt: string;
    updatedAt: string;
}

export function TargetAddressesPage() {
    const [addresses, setAddresses] = useState<TargetAddress[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    // Form states
    const [newAddress, setNewAddress] = useState('');
    const [newNickname, setNewNickname] = useState('');
    const [editNickname, setEditNickname] = useState('');
    const [error, setError] = useState('');

    const fetchAddresses = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/target-addresses');
            const data = await response.json();
            setAddresses(data);
        } catch (error) {
            console.error('Failed to fetch addresses:', error);
            setError('获取跟单对象失败');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAddresses();
    }, []);

    const handleAdd = async () => {
        if (!newAddress.trim()) {
            setError('请输入钱包地址');
            return;
        }

        // Validate address format
        if (!/^0x[a-fA-F0-9]{40}$/.test(newAddress.trim())) {
            setError('无效的钱包地址格式');
            return;
        }

        try {
            const response = await fetch('/api/target-addresses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    address: newAddress.trim(),
                    nickname: newNickname.trim() || undefined
                })
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || '添加失败');
            }

            setNewAddress('');
            setNewNickname('');
            setShowAddForm(false);
            setError('');
            await fetchAddresses();
            await reloadTargets();
        } catch (error: any) {
            setError(error.message || '添加失败');
        }
    };

    const handleUpdate = async (id: number) => {
        try {
            const response = await fetch(`/api/target-addresses/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nickname: editNickname.trim() || null })
            });

            if (!response.ok) throw new Error('更新失败');

            setEditingId(null);
            setEditNickname('');
            await fetchAddresses();
        } catch (error) {
            setError('更新失败');
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('确定要删除这个跟单对象吗？')) return;

        try {
            const response = await fetch(`/api/target-addresses/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) throw new Error('删除失败');

            await fetchAddresses();
            await reloadTargets();
        } catch (error) {
            setError('删除失败');
        }
    };

    const handleToggle = async (id: number, enabled: boolean) => {
        try {
            const response = await fetch(`/api/target-addresses/${id}/toggle`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ enabled })
            });

            if (!response.ok) throw new Error('切换状态失败');

            await fetchAddresses();
            await reloadTargets();
        } catch (error) {
            setError('切换状态失败');
        }
    };

    const reloadTargets = async () => {
        try {
            await fetch('/api/target-addresses/reload', { method: 'POST' });
        } catch (error) {
            console.error('热重载失败:', error);
        }
    };

    const formatDate = (dateStr: string) => {
        return new Intl.DateTimeFormat('zh-CN', {
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(dateStr));
    };

    return (
        <div className="p-5 flex flex-col gap-4" style={{ minHeight: 'calc(100vh - 49px)' }}>
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-orbitron text-lg font-bold tracking-wide" style={{ color: '#F1F5F9' }}>跟单对象</h1>
                    <p className="text-xs mt-1" style={{ color: '#334155' }}>
                        管理目标钱包地址 · 支持热重载无需重启
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={fetchAddresses}
                        disabled={loading}
                        className="btn-ghost"
                    >
                        <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                        刷新
                    </button>
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className="btn-primary"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        {showAddForm ? '取消' : '添加地址'}
                    </button>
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
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}

            {/* Add Form */}
            {showAddForm && (
                <div
                    className="relative rounded-2xl p-5 overflow-hidden"
                    style={{ background: 'rgba(13,18,33,0.95)', border: '1px solid rgba(245,158,11,0.2)' }}
                >
                    <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.5), transparent)' }} />
                    <div className="font-orbitron text-xs font-semibold tracking-widest mb-4" style={{ color: '#F59E0B', fontSize: '0.65rem' }}>
                        ◈ ADD TARGET WALLET
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-xs mb-1.5" style={{ color: '#475569' }}>
                                钱包地址 <span style={{ color: '#EF4444' }}>*</span>
                            </label>
                            <input
                                type="text"
                                value={newAddress}
                                onChange={(e) => setNewAddress(e.target.value)}
                                placeholder="0x..."
                                className="w-full px-3 py-2.5 rounded-xl text-sm font-mono outline-none transition-all"
                                style={{
                                    background: 'rgba(8,12,20,0.8)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    color: '#F1F5F9',
                                }}
                                onFocus={e => (e.currentTarget.style.borderColor = 'rgba(245,158,11,0.4)')}
                                onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                            />
                        </div>
                        <div>
                            <label className="block text-xs mb-1.5" style={{ color: '#475569' }}>
                                备注名称（可选）
                            </label>
                            <input
                                type="text"
                                value={newNickname}
                                onChange={(e) => setNewNickname(e.target.value)}
                                placeholder="例如：聪明钱包 Alpha"
                                className="w-full px-3 py-2.5 rounded-xl text-sm outline-none transition-all"
                                style={{
                                    background: 'rgba(8,12,20,0.8)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    color: '#F1F5F9',
                                }}
                                onFocus={e => (e.currentTarget.style.borderColor = 'rgba(245,158,11,0.4)')}
                                onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                            />
                        </div>
                    </div>
                    <button
                        onClick={handleAdd}
                        className="btn-primary"
                    >
                        确认添加
                    </button>
                </div>
            )}

            {/* Addresses Table */}
            <div
                className="rounded-2xl overflow-hidden flex-1"
                style={{ background: 'rgba(13,18,33,0.9)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                        <thead>
                            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.2)' }}>
                                {['钱包地址', '备注', '状态', '添加时间', '操作'].map(h => (
                                    <th
                                        key={h}
                                        className="px-5 py-3 text-left font-semibold whitespace-nowrap"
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
                                    <td colSpan={5} className="py-12 text-center font-mono" style={{ color: '#334155' }}>
                                        Loading...
                                    </td>
                                </tr>
                            ) : addresses.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-12 text-center font-mono" style={{ color: '#1E293B' }}>
                                        暂无跟单对象
                                    </td>
                                </tr>
                            ) : addresses.map((addr) => (
                                <tr
                                    key={addr.id}
                                    style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(245,158,11,0.02)')}
                                    onMouseLeave={e => (e.currentTarget.style.background = '')}
                                >
                                    {/* Address */}
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className="w-7 h-7 rounded-lg flex items-center justify-center font-bold flex-shrink-0"
                                                style={{
                                                    background: addr.enabled ? 'rgba(245,158,11,0.10)' : 'rgba(255,255,255,0.04)',
                                                    border: `1px solid ${addr.enabled ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.06)'}`,
                                                    color: addr.enabled ? '#F59E0B' : '#334155',
                                                    fontSize: '0.6rem',
                                                }}
                                            >
                                                {addr.nickname ? addr.nickname.slice(0, 2).toUpperCase() : '##'}
                                            </div>
                                            <span
                                                className="font-mono"
                                                style={{ color: '#22D3EE' }}
                                                title={addr.address}
                                            >
                                                {addr.address.slice(0, 6)}...{addr.address.slice(-4)}
                                            </span>
                                            <button
                                                onClick={() => navigator.clipboard.writeText(addr.address)}
                                                className="cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded"
                                                title="复制地址"
                                            >
                                                <Check className="w-3 h-3" style={{ color: '#475569' }} />
                                            </button>
                                        </div>
                                    </td>

                                    {/* Nickname */}
                                    <td className="px-5 py-3.5">
                                        {editingId === addr.id ? (
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={editNickname}
                                                    onChange={(e) => setEditNickname(e.target.value)}
                                                    className="px-2 py-1.5 rounded-lg text-xs outline-none"
                                                    style={{
                                                        background: 'rgba(8,12,20,0.8)',
                                                        border: '1px solid rgba(245,158,11,0.3)',
                                                        color: '#F1F5F9',
                                                        width: 160,
                                                    }}
                                                    autoFocus
                                                />
                                                <button
                                                    onClick={() => handleUpdate(addr.id)}
                                                    className="p-1 rounded cursor-pointer transition-colors"
                                                    style={{ color: '#10B981', background: 'rgba(16,185,129,0.1)' }}
                                                >
                                                    <Check className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    onClick={() => { setEditingId(null); setEditNickname(''); }}
                                                    className="p-1 rounded cursor-pointer transition-colors"
                                                    style={{ color: '#EF4444', background: 'rgba(239,68,68,0.1)' }}
                                                >
                                                    <X className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        ) : (
                                            <span style={{ color: addr.nickname ? '#94A3B8' : '#1E293B' }}>
                                                {addr.nickname || '未命名'}
                                            </span>
                                        )}
                                    </td>

                                    {/* Status */}
                                    <td className="px-5 py-3.5">
                                        <button
                                            onClick={() => handleToggle(addr.id, !addr.enabled)}
                                            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-bold cursor-pointer transition-all"
                                            style={{
                                                color: addr.enabled ? '#10B981' : '#475569',
                                                background: addr.enabled ? 'rgba(16,185,129,0.08)' : 'rgba(255,255,255,0.04)',
                                                border: `1px solid ${addr.enabled ? 'rgba(16,185,129,0.25)' : 'rgba(255,255,255,0.06)'}`,
                                                fontSize: '0.6rem',
                                                letterSpacing: '0.06em',
                                            }}
                                        >
                                            <div
                                                className="w-1.5 h-1.5 rounded-full"
                                                style={{
                                                    background: addr.enabled ? '#10B981' : '#334155',
                                                    boxShadow: addr.enabled ? '0 0 6px #10B981' : 'none',
                                                }}
                                            />
                                            {addr.enabled ? 'ACTIVE' : 'PAUSED'}
                                        </button>
                                    </td>

                                    {/* Date */}
                                    <td className="px-5 py-3.5 font-mono" style={{ color: '#334155' }}>
                                        {formatDate(addr.createdAt)}
                                    </td>

                                    {/* Actions */}
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                onClick={() => {
                                                    setEditingId(addr.id);
                                                    setEditNickname(addr.nickname || '');
                                                }}
                                                className="p-1.5 rounded-lg cursor-pointer transition-all"
                                                style={{ color: '#475569', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                                                onMouseEnter={e => {
                                                    const el = e.currentTarget as HTMLElement;
                                                    el.style.color = '#F59E0B';
                                                    el.style.borderColor = 'rgba(245,158,11,0.3)';
                                                }}
                                                onMouseLeave={e => {
                                                    const el = e.currentTarget as HTMLElement;
                                                    el.style.color = '#475569';
                                                    el.style.borderColor = 'rgba(255,255,255,0.06)';
                                                }}
                                                title="编辑备注"
                                            >
                                                <Edit2 className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(addr.id)}
                                                className="p-1.5 rounded-lg cursor-pointer transition-all"
                                                style={{ color: '#475569', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                                                onMouseEnter={e => {
                                                    const el = e.currentTarget as HTMLElement;
                                                    el.style.color = '#EF4444';
                                                    el.style.borderColor = 'rgba(239,68,68,0.3)';
                                                    el.style.background = 'rgba(239,68,68,0.08)';
                                                }}
                                                onMouseLeave={e => {
                                                    const el = e.currentTarget as HTMLElement;
                                                    el.style.color = '#475569';
                                                    el.style.borderColor = 'rgba(255,255,255,0.06)';
                                                    el.style.background = 'rgba(255,255,255,0.04)';
                                                }}
                                                title="删除"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Hint */}
            <div
                className="px-4 py-3 rounded-xl text-xs flex items-center gap-2"
                style={{
                    background: 'rgba(245,158,11,0.04)',
                    border: '1px solid rgba(245,158,11,0.1)',
                    color: '#475569',
                }}
            >
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#F59E0B', boxShadow: '0 0 6px #F59E0B' }} />
                添加、删除或切换状态后，系统自动热重载无需重启服务。
            </div>
        </div>
    );
}
