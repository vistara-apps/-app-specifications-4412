import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppShell } from './components/AppShell';
import { SentimentDashboard } from './components/SentimentDashboard';
import { TokenDeployment } from './components/TokenDeployment';
import { AutomationConfig } from './components/AutomationConfig';
import { Portfolio } from './components/Portfolio';
import { Activity, BarChart3, Settings, Wallet, Zap } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [deployedTokens, setDeployedTokens] = useState([]);
  const [automationEnabled, setAutomationEnabled] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'deploy', label: 'Deploy Token', icon: Zap },
    { id: 'automation', label: 'Automation', icon: Settings },
    { id: 'portfolio', label: 'Portfolio', icon: Wallet },
  ];

  const handleTokenDeployed = (tokenData) => {
    setDeployedTokens(prev => [tokenData, ...prev]);
  };

  return (
    <AppShell>
      <div className="flex min-h-screen bg-bg cyber-grid">
        {/* Sidebar */}
        <div className="w-64 bg-surface/50 backdrop-blur border-r border-primary/20">
          <div className="p-6">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gradient">SignalDeploy X</h1>
              <p className="text-sm text-text/60 mt-1">AI Token Launch Platform</p>
            </div>
            
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-card'
                        : 'text-text/70 hover:text-text hover:bg-surface/70'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon size={20} />
                    <span>{tab.label}</span>
                  </motion.button>
                );
              })}
            </nav>

            {automationEnabled && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 bg-success/10 border border-success/20 rounded-lg"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-success">Automation Active</span>
                </div>
                <p className="text-xs text-text/60 mt-1">Monitoring social signals...</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === 'dashboard' && <SentimentDashboard />}
              {activeTab === 'deploy' && (
                <TokenDeployment onTokenDeployed={handleTokenDeployed} />
              )}
              {activeTab === 'automation' && (
                <AutomationConfig 
                  enabled={automationEnabled}
                  onToggle={setAutomationEnabled}
                />
              )}
              {activeTab === 'portfolio' && (
                <Portfolio deployedTokens={deployedTokens} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </AppShell>
  );
}

export default App;