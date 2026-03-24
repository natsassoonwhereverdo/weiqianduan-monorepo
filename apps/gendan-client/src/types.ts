export interface SystemEvent {
  timestamp: number;
  type: 'info' | 'success' | 'warning' | 'error';
  category: string;
  message: string;
  data?: any;
}

export interface TransactionEvent {
  timestamp: number;
  txHash: string;
  from: string;
  to: string;
  value: string;
  type: 'detected' | 'copied' | 'confirmed' | 'failed' | 'sell';
  tokenIn?: string;
  tokenOut?: string;
  amountIn?: string;
  amountOut?: string;
  gasPrice?: string;
  status?: string;
  error?: string;
  // 新增字段
  targetAddress?: string;      // 监听的目标地址
  tokenName?: string;          // 币种名称
  tokenSymbol?: string;        // 币种符号
  tokenAddress?: string;       // 币种地址
  followAmount?: string;       // 跟买金额（BNB）
  followTime?: number;         // 跟单耗时（ms）
  currentPosition?: string;    // 当前持仓数量
  positionValue?: string;      // 持仓价值（BNB）
  profit?: string;             // 收益（BNB，正数盈利，负数亏损）
  profitPercent?: number;      // 收益率（百分比）
  isSell?: boolean;            // 是否为卖出交易
}

export interface StatsData {
  totalDetected: number;
  totalCopied: number;
  totalConfirmed: number;
  totalFailed: number;
  successRate: number;
  avgResponseTime: number;
  balance: string;
  isRunning: boolean;
  uptime: number;
}

export interface WebSocketMessage {
  type: 'init' | 'event' | 'transaction' | 'stats' | 'clear';
  data?: any;
}
