import { StatsOverview } from '../components/StatsOverview';
import { EventLog } from '../components/EventLog';
import { TransactionList } from '../components/TransactionList';

interface DashboardProps {
    stats: any;
    events: any[];
    transactions: any[];
}

export function Dashboard({ stats, events, transactions }: DashboardProps) {
    return (
        <div className="p-5 flex flex-col gap-4 h-[calc(100vh-49px)]">
            {/* Stats Row */}
            <StatsOverview stats={stats} />

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
                <TransactionList transactions={transactions} />
                <EventLog events={events} />
            </div>
        </div>
    );
}

