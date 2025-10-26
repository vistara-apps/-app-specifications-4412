import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Plus, Trash2, Settings, Zap, TrendingUp } from 'lucide-react';

interface AutomationRule {
  id: string;
  name: string;
  keywords: string[];
  sentimentThreshold: number;
  volumeThreshold: number;
  tokenTemplate: {
    nameTemplate: string;
    symbolTemplate: string;
    supply: string;
    liquidityAmount: string;
  };
  enabled: boolean;
}

interface AutomationConfigProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
}

export function AutomationConfig({ enabled, onToggle }: AutomationConfigProps) {
  const [rules, setRules] = useState<AutomationRule[]>([
    {
      id: '1',
      name: 'AI Trend Monitor',
      keywords: ['AI', 'artificial intelligence', 'machine learning'],
      sentimentThreshold: 80,
      volumeThreshold: 1000,
      tokenTemplate: {
        nameTemplate: 'AI Trend Token',
        symbolTemplate: 'AITR',
        supply: '1000000',
        liquidityAmount: '50',
      },
      enabled: true,
    },
  ]);

  const [showNewRule, setShowNewRule] = useState(false);
  const [newRule, setNewRule] = useState<Partial<AutomationRule>>({
    name: '',
    keywords: [],
    sentimentThreshold: 75,
    volumeThreshold: 500,
    tokenTemplate: {
      nameTemplate: '',
      symbolTemplate: '',
      supply: '1000000',
      liquidityAmount: '100',
    },
    enabled: true,
  });

  const handleAddRule = () => {
    if (newRule.name && newRule.keywords && newRule.keywords.length > 0) {
      const rule: AutomationRule = {
        ...newRule,
        id: Date.now().toString(),
      } as AutomationRule;
      
      setRules(prev => [...prev, rule]);
      setNewRule({
        name: '',
        keywords: [],
        sentimentThreshold: 75,
        volumeThreshold: 500,
        tokenTemplate: {
          nameTemplate: '',
          symbolTemplate: '',
          supply: '1000000',
          liquidityAmount: '100',
        },
        enabled: true,
      });
      setShowNewRule(false);
    }
  };

  const handleDeleteRule = (id: string) => {
    setRules(prev => prev.filter(rule => rule.id !== id));
  };

  const toggleRule = (id: string) => {
    setRules(prev =>
      prev.map(rule =>
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      )
    );
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gradient mb-2">Automation Hub</h1>
        <p className="text-text/60">Configure AI-powered automated token deployment rules</p>
      </div>

      {/* Master Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-6 glow-border mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-lg ${enabled ? 'bg-success/20' : 'bg-surface'}`}>
              <Bot className={`${enabled ? 'text-success' : 'text-text/60'}`} size={24} />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Master Automation</h2>
              <p className="text-text/60">
                {enabled ? 'AI monitoring active' : 'Automation disabled'}
              </p>
            </div>
          </div>
          
          <motion.button
            onClick={() => onToggle(!enabled)}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              enabled
                ? 'bg-error text-white hover:bg-error/90'
                : 'bg-success text-white hover:bg-success/90'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {enabled ? 'Disable' : 'Enable'} Automation
          </motion.button>
        </div>

        {enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 pt-6 border-t border-primary/20"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-bg/50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="text-success" size={16} />
                  <span className="text-sm font-medium">Active Rules</span>
                </div>
                <div className="text-2xl font-bold">{rules.filter(r => r.enabled).length}</div>
              </div>
              
              <div className="bg-bg/50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Zap className="text-warning" size={16} />
                  <span className="text-sm font-medium">Triggers Today</span>
                </div>
                <div className="text-2xl font-bold">3</div>
              </div>
              
              <div className="bg-bg/50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Settings className="text-primary" size={16} />
                  <span className="text-sm font-medium">Monitoring</span>
                </div>
                <div className="text-2xl font-bold">24/7</div>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Rules List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {rules.map((rule, index) => (
          <motion.div
            key={rule.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-surface/70 backdrop-blur border rounded-lg p-6 glow-border ${
              rule.enabled ? 'border-primary/20' : 'border-text/20'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">{rule.name}</h3>
              <div className="flex items-center space-x-2">
                <motion.button
                  onClick={() => toggleRule(rule.id)}
                  className={`w-12 h-6 rounded-full relative transition-all ${
                    rule.enabled ? 'bg-success' : 'bg-text/20'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${
                      rule.enabled ? 'left-7' : 'left-1'
                    }`}
                  />
                </motion.button>
                
                <motion.button
                  onClick={() => handleDeleteRule(rule.id)}
                  className="p-2 text-error hover:bg-error/20 rounded-lg transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Trash2 size={16} />
                </motion.button>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-sm text-text/60">Keywords:</span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {rule.keywords.map((keyword, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-text/60">Sentiment Threshold:</span>
                  <div className="text-lg font-medium">{rule.sentimentThreshold}%</div>
                </div>
                <div>
                  <span className="text-sm text-text/60">Volume Threshold:</span>
                  <div className="text-lg font-medium">{rule.volumeThreshold}</div>
                </div>
              </div>

              <div>
                <span className="text-sm text-text/60">Token Template:</span>
                <div className="mt-1 text-sm">
                  <div>{rule.tokenTemplate.nameTemplate} ({rule.tokenTemplate.symbolTemplate})</div>
                  <div>Supply: {parseInt(rule.tokenTemplate.supply).toLocaleString()}</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Add New Rule */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: rules.length * 0.1 }}
          className="bg-surface/70 backdrop-blur border border-dashed border-primary/40 rounded-lg p-6"
        >
          {!showNewRule ? (
            <motion.button
              onClick={() => setShowNewRule(true)}
              className="w-full h-full min-h-[200px] flex flex-col items-center justify-center text-text/60 hover:text-text hover:border-primary/60 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Plus size={32} className="mb-2" />
              <span>Add New Rule</span>
            </motion.button>
          ) : (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">New Automation Rule</h3>
              
              <div>
                <label className="block text-sm font-medium mb-2">Rule Name</label>
                <input
                  type="text"
                  value={newRule.name || ''}
                  onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., DeFi Trend Monitor"
                  className="w-full px-3 py-2 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Keywords (comma separated)</label>
                <input
                  type="text"
                  onChange={(e) => setNewRule(prev => ({ 
                    ...prev, 
                    keywords: e.target.value.split(',').map(k => k.trim()).filter(k => k)
                  }))}
                  placeholder="DeFi, yield farming, liquidity"
                  className="w-full px-3 py-2 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Sentiment %</label>
                  <input
                    type="number"
                    value={newRule.sentimentThreshold || 75}
                    onChange={(e) => setNewRule(prev => ({ 
                      ...prev, 
                      sentimentThreshold: parseInt(e.target.value) 
                    }))}
                    className="w-full px-3 py-2 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Volume</label>
                  <input
                    type="number"
                    value={newRule.volumeThreshold || 500}
                    onChange={(e) => setNewRule(prev => ({ 
                      ...prev, 
                      volumeThreshold: parseInt(e.target.value) 
                    }))}
                    className="w-full px-3 py-2 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div className="flex space-x-2">
                <motion.button
                  onClick={handleAddRule}
                  className="flex-1 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all text-sm font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Add Rule
                </motion.button>
                <motion.button
                  onClick={() => setShowNewRule(false)}
                  className="px-4 py-2 bg-surface text-text/70 rounded-lg hover:text-text transition-all text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Cancel
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}