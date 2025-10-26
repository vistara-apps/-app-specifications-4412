import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, TrendingDown, Copy, Eye } from 'lucide-react';

interface PortfolioProps {
  deployedTokens: any[];
}

export function Portfolio({ deployedTokens }: PortfolioProps) {
  const [selectedToken, setSelectedToken] = useState<any>(null);

  // Mock additional data for portfolio view
  const mockTokens = [
    {
      address: '0x1234567890123456789012345678901234567890',
      name: 'AI Trend Token',
      symbol: 'AITR',
      totalSupply: '1000000',
      deployedAt: '2024-01-15T10:30:00Z',
      liquidityProvided: true,
      creator: '0xuser123',
      currentPrice: '$0.045',
      priceChange24h: 12.5,
      volume24h: '$15,420',
      marketCap: '$45,000',
      holders: 127,
    },
    {
      address: '0x0987654321098765432109876543210987654321',
      name: 'DeFi Signal',
      symbol: 'DFIS',
      totalSupply: '500000',
      deployedAt: '2024-01-14T16:45:00Z',
      liquidityProvided: true,
      creator: '0xuser123',
      currentPrice: '$0.089',
      priceChange24h: -3.2,
      volume24h: '$8,930',
      marketCap: '$44,500',
      holders: 89,
    },
    ...deployedTokens
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const totalValue = mockTokens.reduce((acc, token) => {
    const price = parseFloat(token.currentPrice?.replace('$', '') || '0');
    const supply = parseFloat(token.totalSupply);
    return acc + (price * supply);
  }, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gradient mb-2">Portfolio</h1>
        <p className="text-text/60">Track and manage your deployed tokens</p>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Tokens', value: mockTokens.length.toString(), change: '+2', color: 'primary' },
          { label: 'Total Value', value: `$${totalValue.toLocaleString()}`, change: '+8.5%', color: 'success' },
          { label: 'Active Liquidity', value: `${mockTokens.filter(t => t.liquidityProvided).length}`, change: '100%', color: 'accent' },
          { label: 'Avg Performance', value: '4.2%', change: '+1.8%', color: 'warning' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-4 glow-border"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text/60">{stat.label}</span>
              <span className="text-xs text-success">{stat.change}</span>
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Tokens Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockTokens.map((token, index) => (
          <motion.div
            key={token.address}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-6 glow-border hover:border-primary/40 transition-all cursor-pointer"
            onClick={() => setSelectedToken(token)}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold">{token.name}</h3>
                <p className="text-sm text-text/60">{token.symbol}</p>
              </div>
              
              <div className="text-right">
                <div className="text-lg font-bold">{token.currentPrice}</div>
                <div className={`text-sm flex items-center space-x-1 ${
                  token.priceChange24h > 0 ? 'text-success' : 'text-error'
                }`}>
                  {token.priceChange24h > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  <span>{Math.abs(token.priceChange24h)}%</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text/60">Market Cap:</span>
                <span>{token.marketCap}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text/60">Volume 24h:</span>
                <span>{token.volume24h}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text/60">Holders:</span>
                <span>{token.holders}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-primary/20">
              <div className="flex items-center justify-between">
                <span className="text-xs text-text/60">
                  Deployed {new Date(token.deployedAt).toLocaleDateString()}
                </span>
                {token.liquidityProvided && (
                  <span className="text-xs bg-success/20 text-success px-2 py-1 rounded-full">
                    Liquid
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {mockTokens.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full flex flex-col items-center justify-center py-16 text-text/60"
          >
            <Eye size={48} className="mb-4" />
            <h3 className="text-xl font-semibold mb-2">No tokens yet</h3>
            <p>Deploy your first token to start building your portfolio</p>
          </motion.div>
        )}
      </div>

      {/* Token Detail Modal */}
      {selectedToken && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-bg/80 backdrop-blur flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedToken(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-surface border border-primary/20 rounded-lg p-6 max-w-lg w-full glow-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">{selectedToken.name}</h2>
                <p className="text-text/60">{selectedToken.symbol}</p>
              </div>
              <motion.button
                onClick={() => setSelectedToken(null)}
                className="text-text/60 hover:text-text"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                ✕
              </motion.button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Contract Address:</span>
                <div className="flex items-center space-x-2">
                  <code className="text-sm bg-bg/50 px-2 py-1 rounded">
                    {selectedToken.address.slice(0, 10)}...{selectedToken.address.slice(-8)}
                  </code>
                  <motion.button
                    onClick={() => copyToClipboard(selectedToken.address)}
                    className="p-1 hover:bg-primary/20 rounded"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Copy size={14} />
                  </motion.button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span>Total Supply:</span>
                <span>{parseInt(selectedToken.totalSupply).toLocaleString()} {selectedToken.symbol}</span>
              </div>

              <div className="flex items-center justify-between">
                <span>Current Price:</span>
                <span className="font-bold">{selectedToken.currentPrice}</span>
              </div>

              <div className="flex space-x-2 mt-6">
                <motion.button
                  className="flex-1 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all text-sm font-medium flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ExternalLink size={16} />
                  <span>View on Explorer</span>
                </motion.button>
                
                <motion.button
                  className="flex-1 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-all text-sm font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Trade on OKX DEX
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}