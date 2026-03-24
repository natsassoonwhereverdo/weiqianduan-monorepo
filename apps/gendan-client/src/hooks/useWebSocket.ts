import { useState, useEffect, useCallback, useRef } from 'react';
import { SystemEvent, TransactionEvent, StatsData, WebSocketMessage } from '../types';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3000';

export function useWebSocket() {
  const [connected, setConnected] = useState(false);
  const [stats, setStats] = useState<StatsData>({
    totalDetected: 0,
    totalCopied: 0,
    totalConfirmed: 0,
    totalFailed: 0,
    successRate: 0,
    avgResponseTime: 0,
    balance: '0',
    isRunning: false,
    uptime: 0,
  });
  const [events, setEvents] = useState<SystemEvent[]>([]);
  const [transactions, setTransactions] = useState<TransactionEvent[]>([]);
  
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>();

  const connect = useCallback(() => {
    try {
      const ws = new WebSocket(WS_URL);
      
      ws.onopen = () => {
        console.log('✅ WebSocket已连接');
        setConnected(true);
      };

      ws.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          
          switch (message.type) {
            case 'init':
              if (message.data.stats) setStats(message.data.stats);
              if (message.data.events) setEvents(message.data.events);
              if (message.data.transactions) setTransactions(message.data.transactions);
              break;
              
            case 'stats':
              setStats(message.data);
              break;
              
            case 'event':
              setEvents(prev => [message.data, ...prev].slice(0, 100));
              break;
              
            case 'transaction':
              setTransactions(prev => [message.data, ...prev].slice(0, 50));
              break;
              
            case 'clear':
              setEvents([]);
              setTransactions([]);
              setStats(prev => ({
                ...prev,
                totalDetected: 0,
                totalCopied: 0,
                totalConfirmed: 0,
                totalFailed: 0,
                successRate: 0,
                avgResponseTime: 0,
              }));
              break;
          }
        } catch (error) {
          console.error('解析WebSocket消息失败:', error);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket错误:', error);
      };

      ws.onclose = () => {
        console.log('❌ WebSocket已断开');
        setConnected(false);
        
        // 3秒后自动重连
        reconnectTimeoutRef.current = setTimeout(() => {
          console.log('🔄 尝试重新连接...');
          connect();
        }, 3000);
      };

      wsRef.current = ws;
    } catch (error) {
      console.error('WebSocket连接失败:', error);
      setConnected(false);
    }
  }, []);

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);

  return {
    connected,
    stats,
    events,
    transactions,
  };
}
