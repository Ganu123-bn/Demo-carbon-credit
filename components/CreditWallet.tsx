
import React from 'react';
import { UserData, Transaction, TransactionType } from '../types';
import { ArrowDownTrayIcon, ArrowUpTrayIcon, BanknotesIcon, CreditCardIcon } from './icons';

interface CreditWalletProps {
  user: UserData;
  onTransaction: (transaction: Transaction) => void;
}

const getTransactionIcon = (type: TransactionType) => {
  switch (type) {
    case TransactionType.EARNED_SOLAR:
      return <ArrowDownTrayIcon className="w-5 h-5 text-green-500" />;
    case TransactionType.EARNED_CARBON:
      return <ArrowDownTrayIcon className="w-5 h-5 text-green-500" />;
    case TransactionType.TRANSFER:
      return <ArrowUpTrayIcon className="w-5 h-5 text-yellow-500" />;
    case TransactionType.REDEEM:
      return <BanknotesIcon className="w-5 h-5 text-blue-500" />;
    default:
      return <CreditCardIcon className="w-5 h-5 text-gray-400" />;
  }
};

const CreditWallet: React.FC<CreditWalletProps> = ({ user, onTransaction }) => {
  
  const handleTransfer = () => {
    const amount = parseFloat(prompt('How many credits to transfer?', '1.0') || '0');
    if (amount > 0 && amount <= (user.solarCredits + user.carbonCredits)) {
      onTransaction({
        id: `txn_${Date.now()}`,
        type: TransactionType.TRANSFER,
        amount: amount,
        description: `Transferred to user_xyz`,
        timestamp: new Date(),
      });
    } else {
      alert('Invalid amount or insufficient balance.');
    }
  };

  const handleRedeem = () => {
    const amount = parseFloat(prompt('How many credits to redeem?', '0.5') || '0');
    if (amount > 0 && amount <= (user.solarCredits + user.carbonCredits)) {
      onTransaction({
        id: `txn_${Date.now()}`,
        type: TransactionType.REDEEM,
        amount: amount,
        description: `Redeemed for cash`,
        timestamp: new Date(),
      });
    } else {
      alert('Invalid amount or insufficient balance.');
    }
  };


  return (
    <div className="bg-card rounded-xl shadow-sm p-6 h-full">
      <h2 className="text-xl font-bold text-text-primary">My Credit Wallet</h2>
      <p className="text-sm text-text-secondary">User ID: {user.id}</p>

      <div className="mt-6 space-y-4">
        <div>
          <p className="text-sm font-medium text-text-secondary">Solar Credits</p>
          <p className="text-2xl font-bold text-secondary">{user.solarCredits.toFixed(5)}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-text-secondary">Carbon Credits</p>
          <p className="text-2xl font-bold text-primary">{user.carbonCredits.toFixed(5)}</p>
        </div>
      </div>

      <div className="mt-6 flex space-x-4">
        <button onClick={handleTransfer} className="flex-1 bg-yellow-400 text-yellow-900 font-semibold py-2 px-4 rounded-lg hover:bg-yellow-500 transition-colors">
          Transfer
        </button>
        <button onClick={handleRedeem} className="flex-1 bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
          Redeem
        </button>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold text-text-primary">Recent Transactions</h3>
        <ul className="mt-4 space-y-3 max-h-60 overflow-y-auto pr-2">
          {user.transactions.length === 0 ? (
            <p className="text-sm text-text-secondary text-center py-4">No transactions yet.</p>
          ) : (
            user.transactions.map((tx) => (
              <li key={tx.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-gray-100 p-2 rounded-full">{getTransactionIcon(tx.type)}</div>
                  <div>
                    <p className="font-medium text-text-primary">{tx.description}</p>
                    <p className="text-xs text-text-secondary">{tx.timestamp.toLocaleTimeString()}</p>
                  </div>
                </div>
                <p className={`font-semibold ${tx.type.startsWith('EARNED') ? 'text-green-600' : 'text-red-500'}`}>
                  {tx.type.startsWith('EARNED') ? '+' : '-'}
                  {tx.amount.toFixed(4)}
                </p>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default CreditWallet;
