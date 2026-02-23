import React from 'react';
import { formatINR } from '../utils/formatters';
import { X, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';

export function SettlementModal({ isOpen, onClose, bank }) {
  if (!isOpen) return null;

  const { players, totalOutstanding, totalBank } = bank;
  
  // Calculate Settlements
  let losers = players.filter(p => p.currentBalance > 0).map(p => ({ ...p, owe: p.currentBalance }));
  let winners = players.filter(p => p.currentBalance < 0).map(p => ({ ...p, owed: Math.abs(p.currentBalance) }));
  
  const transactions = [];
  
  // Create copies to mutate during calculation
  let currentLosers = [...losers].sort((a, b) => b.owe - a.owe);
  let currentWinners = [...winners].sort((a, b) => b.owed - a.owed);

  currentLosers.forEach(loser => {
    currentWinners.forEach(winner => {
      if (loser.owe === 0 || winner.owed === 0) return;
      
      const amount = Math.min(loser.owe, winner.owed);
      transactions.push({
        from: loser.name,
        to: winner.name,
        amount
      });
      
      loser.owe -= amount;
      winner.owed -= amount;
    });
  });

  // Calculate Errors
  const isPerfect = totalOutstanding === 0;

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 40,
          animation: 'fadeIn 0.2s ease-out'
        }}
        onClick={onClose}
      />
      
      {/* Drawer Container */}
      <div 
        className="glass-panel"
        style={{
          position: 'fixed',
          bottom: 0, left: 0, right: 0,
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '1.5rem',
          paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          zIndex: 50,
          transform: 'translateY(0)',
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          maxWidth: '600px',
          margin: '0 auto',
          background: 'var(--bg-dark)' // ensure readability over the sand theme
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Game Settlement</h2>
          <button className="btn-icon btn-outline" style={{ border: 'none' }} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Error / Perfect Status */}
        <div style={{ 
          padding: '1rem', 
          borderRadius: 'var(--radius-md)', 
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          background: isPerfect ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
          color: isPerfect ? 'var(--color-success)' : 'var(--color-danger)',
          border: '1px solid currentColor'
        }}>
          {isPerfect ? (
            <CheckCircle size={24} />
          ) : (
            <AlertTriangle size={24} />
          )}
          <div>
            <p style={{ fontWeight: '600' }}>
              {isPerfect ? "Ledger is perfect!" : "Discrepancy Detected"}
            </p>
            {!isPerfect && (
              <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
                {totalOutstanding > 0 
                  ? `Loss is ${formatINR(totalOutstanding)} more (Missing Chips)` 
                  : `Profit is ${formatINR(Math.abs(totalOutstanding))} more (Extra Chips Returned)`}
              </p>
            )}
          </div>
        </div>

        {/* Transactions List */}
        {transactions.length > 0 ? (
          <div>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Who Owes Whom</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {transactions.map((tx, idx) => (
                <div key={idx} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '1rem',
                  background: 'var(--bg-card)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500' }}>
                    <span style={{ color: 'var(--color-danger)' }}>{tx.from}</span>
                    <ArrowRight size={16} className="text-muted" />
                    <span style={{ color: 'var(--color-success)' }}>{tx.to}</span>
                  </div>
                  <span style={{ fontWeight: '700' }}>{formatINR(tx.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-muted" style={{ textAlign: 'center', padding: '1rem 0' }}>
            No settlements required. Everyone broke even or no players played!
          </p>
        )}
      </div>
    </>
  );
}
