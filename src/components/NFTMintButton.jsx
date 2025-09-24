import React, { useState } from 'react';
import { Coins, CheckCircle, Loader } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function NFTMintButton({ entry, onMintSuccess }) {
  const [isMinting, setIsMinting] = useState(false);
  const [mintStatus, setMintStatus] = useState(null);
  const { createSession } = usePaymentContext();

  const handleMint = async () => {
    if (!entry || entry.isMinted) return;

    setIsMinting(true);
    setMintStatus('payment');

    try {
      // Process payment first
      await createSession();
      setMintStatus('minting');

      // Simulate NFT minting process
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock NFT data - in real implementation, this would come from smart contract
      const nftData = {
        contractAddress: '0x742d35Cc9999A7B0a2DbC506D8E1e14C3F9B9a7C',
        tokenId: Math.floor(Math.random() * 10000).toString(),
      };

      setMintStatus('success');
      onMintSuccess(nftData);

    } catch (error) {
      console.error('Minting failed:', error);
      setMintStatus('error');
    } finally {
      setIsMinting(false);
      setTimeout(() => setMintStatus(null), 3000);
    }
  };

  const getButtonContent = () => {
    if (entry?.isMinted) {
      return (
        <>
          <CheckCircle size={18} />
          <span>Already Minted</span>
        </>
      );
    }

    if (isMinting) {
      return (
        <>
          <Loader size={18} className="animate-spin" />
          <span>
            {mintStatus === 'payment' ? 'Processing Payment...' : 
             mintStatus === 'minting' ? 'Minting NFT...' : 'Processing...'}
          </span>
        </>
      );
    }

    return (
      <>
        <Coins size={18} />
        <span>Mint as NFT</span>
        <span className="text-xs opacity-80">$0.001</span>
      </>
    );
  };

  const getStatusMessage = () => {
    switch (mintStatus) {
      case 'success':
        return (
          <div className="text-center p-md bg-green-50 border border-green-200 rounded-md">
            <CheckCircle size={20} className="text-green-600 mx-auto mb-xs" />
            <p className="text-sm text-green-800 font-medium">Successfully minted as NFT!</p>
          </div>
        );
      case 'error':
        return (
          <div className="text-center p-md bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">Minting failed. Please try again.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-md">
      <button
        onClick={handleMint}
        disabled={isMinting || entry?.isMinted || !entry}
        className={`
          flex items-center justify-center space-x-xs w-full px-lg py-md rounded-md font-semibold transition-all duration-150
          ${entry?.isMinted 
            ? 'bg-green-100 text-green-800 border border-green-200 cursor-not-allowed' 
            : isMinting 
              ? 'bg-subtle text-text cursor-not-allowed'
              : 'btn-primary'
          }
        `}
      >
        {getButtonContent()}
      </button>

      {mintStatus && getStatusMessage()}

      {!entry?.isMinted && (
        <div className="text-center">
          <p className="text-xs text-subtle">
            Mint your journal entry as a unique NFT on Base blockchain
          </p>
        </div>
      )}
    </div>
  );
}