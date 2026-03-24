import { StatsData } from '../types';
import { formatBNB } from '../utils/helpers';
import { Activity, TrendingUp, CheckCircle, XCircle, Wallet, Zap } from 'lucide-react';
import { StatCard } from './StatCard';

interface StatsOverviewProps {
  stats: StatsData;
}

export function StatsOverview({ stats }: StatsOverviewProps) {
  const successRate = Number(stats.successRate) || 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
      <StatCard
        title="DETECTED"
        value={stats.totalDetected}
        icon={<Activity className="w-4 h-4" />}
        accent="#22D3EE"
      />
      
      <StatCard
        title="COPIED"
        value={stats.totalCopied}
        icon={<TrendingUp className="w-4 h-4" />}
        accent="#8B5CF6"
      />

      <StatCard
        title="CONFIRMED"
        value={stats.totalConfirmed}
        icon={<CheckCircle className="w-4 h-4" />}
        accent="#10B981"
      />

      <StatCard
        title="FAILED"
        value={stats.totalFailed}
        icon={<XCircle className="w-4 h-4" />}
        accent="#EF4444"
      />

      <StatCard
        title="SUCCESS RATE"
        value={`${successRate}%`}
        icon={<Zap className="w-4 h-4" />}
        accent={successRate >= 80 ? '#10B981' : successRate >= 60 ? '#F59E0B' : '#EF4444'}
      />

      <StatCard
        title="WALLET"
        value={formatBNB(stats.balance)}
        subtitle="BNB"
        icon={<Wallet className="w-4 h-4" />}
        accent="#F59E0B"
      />
    </div>
  );
}
