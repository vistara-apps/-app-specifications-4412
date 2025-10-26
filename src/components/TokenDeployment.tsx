import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAccount, useWalletClient } from 'wagmi';
import { Rocket, Settings, DollarSign, Info, Zap } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface TokenDeploymentProps {
  onTokenDeployed: (tokenData: any) => void;
}

export function TokenDeployment({ onTokenDeployed }: TokenDeploymentProps) {
  const { address } = useAccount();
  const { data: walletClient } = useWalletClient();
  const { createSession } = usePaymentContext();
  
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    totalSupply: '1000000',
    decimals: '18',
    liquidityAmount: '100',
    liquidityToken: 'OKB',
  });
  
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentStep, setDeploymentStep] = useState(0);
  const [paid, setPaid] = useState(false);

  const deploymentSteps = [
    'Validating parameters...',
    'Processing payment...',
    'Deploying token contract...',
    'Adding liquidity to OKX DEX...',
    'Finalizing deployment...'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleDeploy = async () => {
    if (!address || !paid) return;

    setIsDeploying(true);
    setDeploymentStep(0);

    // Simulate deployment process
    for (let i = 0; i < deploymentSteps.length; i++) {
      setDeploymentStep(i);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    // Mock token deployment
    const tokenData = {
      address: `0x${Math.random().toString(16).substr(2, 40)}`,
      name: formData.name,
      symbol: formData.symbol,
      totalSupply: formData.totalSupply,
      deployedAt: new Date().toISOString(),
      liquidityProvided: true,
      creator: address,
    };

    onTokenDeployed(tokenData);
    setIsDeploying(false);
    setDeploymentStep(0);
    setPaid(false);
    
    // Reset form
    setFormData({
      name: '',
      symbol: '',
      totalSupply: '1000000',
      decimals: '18',
      liquidityAmount: '100',
      liquidityToken: 'OKB',
    });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gradient mb-2">Deploy Token</h1>
        <p className="text-text/60">Create and launch your token on X Layer with automated liquidity</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-6 glow-border"
          >
            <h2 className="text-xl font-semibold mb-6 flex items-center space-x-2">
              <Settings className="text-primary" size={20} />
              <span>Token Configuration</span>
            </h2>

            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Token Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="e.g., MyToken"
                    className="w-full px-4 py-3 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Symbol</label>
                  <input
                    type="text"
                    value={formData.symbol}
                    onChange={(e) => handleInputChange('symbol', e.target.value.toUpperCase())}
                    placeholder="e.g., MTK"
                    className="w-full px-4 py-3 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Total Supply</label>
                  <input
                    type="number"
                    value={formData.totalSupply}
                    onChange={(e) => handleInputChange('totalSupply', e.target.value)}
                    placeholder="1000000"
                    className="w-full px-4 py-3 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Decimals</label>
                  <select
                    value={formData.decimals}
                    onChange={(e) => handleInputChange('decimals', e.target.value)}
                    className="w-full px-4 py-3 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none transition-all"
                  >
                    <option value="18">18 (Standard)</option>
                    <option value="6">6 (USDC-like)</option>
                    <option value="8">8 (BTC-like)</option>
                  </select>
                </div>
              </div>

              {/* Liquidity */}
              <div className="border-t border-primary/20 pt-6">
                <h3 className="text-lg font-medium mb-4 flex items-center space-x-2">
                  <DollarSign className="text-accent" size={18} />
                  <span>Initial Liquidity</span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Amount</label>
                    <input
                      type="number"
                      value={formData.liquidityAmount}
                      onChange={(e) => handleInputChange('liquidityAmount', e.target.value)}
                      placeholder="100"
                      className="w-full px-4 py-3 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Pair With</label>
                    <select
                      value={formData.liquidityToken}
                      onChange={(e) => handleInputChange('liquidityToken', e.target.value)}
                      className="w-full px-4 py-3 bg-bg/50 border border-primary/20 rounded-lg focus:border-primary focus:outline-none transition-all"
                    >
                      <option value="OKB">OKB</option>
                      <option value="USDT">USDT</option>
                      <option value="USDC">USDC</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Cost Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-6 glow-border"
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <Info className="text-warning" size={18} />
              <span>Cost Breakdown</span>
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text/60">Platform Fee</span>
                <span>$0.001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text/60">Gas (Est.)</span>
                <span>~0.05 OKB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text/60">Liquidity</span>
                <span>{formData.liquidityAmount} {formData.liquidityToken}</span>
              </div>
              <div className="border-t border-primary/20 pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>~{formData.liquidityAmount} {formData.liquidityToken}</span>
              </div>
            </div>
          </motion.div>

          {/* Deploy Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            {!paid ? (
              <motion.button
                onClick={handlePayment}
                disabled={!address || !formData.name || !formData.symbol}
                className="w-full py-4 bg-warning text-bg font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-warning/90 transition-all flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <DollarSign size={20} />
                <span>Pay Platform Fee ($0.001)</span>
              </motion.button>
            ) : (
              <motion.button
                onClick={handleDeploy}
                disabled={isDeploying || !address}
                className="w-full py-4 bg-primary text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-all flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Rocket size={20} />
                <span>{isDeploying ? 'Deploying...' : 'Deploy Token'}</span>
              </motion.button>
            )}

            {!address && (
              <p className="text-sm text-text/60 text-center">
                Connect your wallet to continue
              </p>
            )}
          </motion.div>

          {/* Deployment Progress */}
          {isDeploying && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface/70 backdrop-blur border border-primary/20 rounded-lg p-6 glow-border"
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                <Zap className="text-primary animate-pulse" size={18} />
                <span>Deployment Progress</span>
              </h3>
              
              <div className="space-y-3">
                {deploymentSteps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 ${
                      index <= deploymentStep ? 'text-text' : 'text-text/30'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${
                      index < deploymentStep ? 'bg-success' :
                      index === deploymentStep ? 'bg-primary animate-pulse' :
                      'bg-text/20'
                    }`} />
                    <span className="text-sm">{step}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}