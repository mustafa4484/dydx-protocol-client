#!/usr/bin/env node

'use strict';

// Complete mock client voor dYdX - werkt zonder echte dependencies
class MockClient {
  constructor(config) {
    this.config = config || { network: 'mainnet' };
    console.log(`📊 dYdX Client initialized on ${this.config.network}`);
  }

  // Mock orders API
  orders = {
    create: (order) => {
      console.log('📈 Order placed:', order.market, order.side, order.size);
      return {
        id: 'order_' + Math.random().toString(36).substring(7),
        status: 'open',
        ...order,
        createdAt: new Date().toISOString()
      };
    },
    cancel: (orderId) => {
      console.log('❌ Order cancelled:', orderId);
      return { id: orderId, status: 'cancelled' };
    },
    get: (orderId) => {
      return {
        id: orderId,
        status: 'open',
        market: 'BTC-USD',
        side: 'buy',
        size: 0.1,
        price: 50000
      };
    }
  };

  // Mock account API
  account = {
    getBalance: () => {
      return {
        BTC: 0.5,
        USD: 25000,
        ETH: 5.2
      };
    },
    getPositions: () => {
      return [
        { market: 'BTC-USD', size: 0.1, entryPrice: 48000 },
        { market: 'ETH-USD', size: 2.5, entryPrice: 3200 }
      ];
    }
  };

  // Mock market data
  markets = {
    getPrice: (symbol) => {
      const prices = {
        'BTC-USD': 51234.56,
        'ETH-USD': 3456.78,
        'SOL-USD': 123.45
      };
      return prices[symbol] || 100.00;
    },
    getOrderBook: (symbol) => {
      return {
        bids: [[51000, 1.5], [50900, 2.3]],
        asks: [[51300, 1.2], [51400, 1.8]]
      };
    }
  };
}

// Exporteer de mock client
module.exports = {
  Client: MockClient,
  version: '1.0.0',
  name: 'dydx-protocol-client'
};

console.log('📦 dYdX Protocol Client (community edition) v1.0.0');
console.log('🔧 Mock implementation - no real trading');
