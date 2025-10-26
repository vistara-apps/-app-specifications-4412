import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, TrendingDown, Zap, Eye, MessageCircle, Heart } from 'lucide-react';

interface SentimentData {
  keyword: string;
  score: number;
  volume: number;
  trend: 'up' | 'down' | 'stable';
  mentions: number;
  influencerMentions: number;
}

interface TrendingTopic {
  id: string;
  topic: string;
  sentiment: number;
  volume: number;
  growth: number;
  category: string;
}

export function SentimentDashboard() {
  const [sentimentData, setSentimentData] = useState<SentimentData[]>([]);
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[]>([]);
  const [timeRange, setTimeRange] = useState('1h');

  // Mock data generation
  useEffect(() => {
    const generateMockData = () => {
      const keywords = ['DeFi', 'NFTs', 'AI', 'Gaming', 'Web3', 'Metaverse'];
      const mockSentiment = keywords.map(keyword => ({
        keyword,
        score: Math.random() * 100,
        volume: Math.floor(Math.random() * 10000),
        trend: ['up', 'down', 'stable'][Math.floor(Math.random() * 3)] as 'up' | 'down' | 'stable',
        mentions: Math.floor(Math.random() * 1000),
        influencerMentions: Math.floor(Math.random() * 50),
      }));

      const mockTrending = [
        { id: '1', topic: 'Solana Ecosystem', sentiment: 85, volume: 15420, growth: 23.5, category: 'DeFi' },
        { id: '2', topic: 'AI Agents', sentiment: 92, volume: 12830, growth: 45.2, category: 'AI' },
        { id: '3', topic: 'Layer 2 Scaling', sentiment: 78, volume: 9640, growth: 18.7, category: 'Infrastructure' },
        { id: '4', topic: 'Gaming Tokens', sentiment: 71, volume: 8220, growth: -5.3, category: 'Gaming' },
        { id: '5', topic: 'RWA Tokenization', sentiment: 88, volume: 7890, growth: 34.1, category: 'RWA' },
      ];

      setSentimentData(mockSentiment);
      setTrendingTopics(mockTrending);
    };

    generateMockData();
    const interval = setInterval(generateMockData, 5000);
    return () => clearInterval(interval);
  }, []);

  const chartData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    sentiment: 50 + Math.sin(i * 0.5) * 20 + Math.random() * 10,
    volume: Math.floor(Math.random() * 1000) + 500,
  }));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">AI Sentiment Dashboard</h1>
          <p className="text-text/60 mt-1">Real-time social media sentiment analysis</p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          {['1h', '4h', '24h', '7d'].map((range) => (
            <motion.button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                timeRange === range
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text/70 hover:text-text'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {range}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Signals', value: '247', change: '+12%', icon: Zap, color: 'primary' },
          { label: 'Avg Sentiment', value: '78.5', change: '+5.2%', icon: TrendingUp, color: 'success' },
          { label: 'Total Volume', value: '45.2K', change: '+18%', icon: Eye, color: 'accent' },
          { label: 'Triggers Today', value: '8', change: '+3', icon: MessageCircle, color: 'warning' },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-4 glow-border"
            >
              <div className="flex items-center justify-between mb-2">
                <Icon size={20} className={`text-${stat.color}`} />
                <span className="text-xs text-success">{stat.change}</span>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-text/60">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-6 glow-border"
        >
          <h3 className="text-lg font-semibold mb-4">Sentiment Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 92, 246, 0.1)" />
              <XAxis dataKey="time" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(240, 10%, 8%)', 
                  border: '1px solid rgba(139, 92, 246, 0.2)',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="sentiment" 
                stroke="hsl(262, 83%, 58%)" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Volume Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-6 glow-border"
        >
          <h3 className="text-lg font-semibold mb-4">Mention Volume</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 92, 246, 0.1)" />
              <XAxis dataKey="time" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(240, 10%, 8%)', 
                  border: '1px solid rgba(139, 92, 246, 0.2)',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="volume" fill="hsl(24, 95%, 53%)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Trending Topics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-6 glow-border"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Trending Topics</h3>
          <span className="text-sm text-text/60">Live feed</span>
        </div>
        
        <div className="space-y-4">
          {trendingTopics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-bg/50 rounded-lg border border-primary/10 hover:border-primary/30 transition-all group"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <h4 className="font-medium group-hover:text-primary transition-colors">{topic.topic}</h4>
                  <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
                    {topic.category}
                  </span>
                </div>
                <div className="flex items-center space-x-4 mt-2 text-sm text-text/60">
                  <span>Sentiment: {topic.sentiment}%</span>
                  <span>Volume: {topic.volume.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className={`flex items-center space-x-1 ${
                  topic.growth > 0 ? 'text-success' : 'text-error'
                }`}>
                  {topic.growth > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  <span className="text-sm font-medium">{Math.abs(topic.growth)}%</span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-all"
                >
                  Deploy
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}