import React from 'react';
import { X, Clock, ArrowRight } from 'lucide-react';
import { formatINR, formatDate } from '../utils/formatters';

export function TransactionsModal({ isOpen, onClose, transactions, players }) {
  if (!isOpen) return null;

  const getPlayerName = (id) => {
    const player = players.find(p => p.id === id);
    return player ? player.name : 'Unknown Player';
  };

  const getActionColor = (type) => {
    if (type === 'ADD_BUY_IN') return 'var(--color-success)';
    if (type === 'RETURN_CHIPS') return 'var(--color-danger)';
    return 'var(--text-main)';
  };

  const getActionText = (type) => {
    if (type === 'ADD_BUY_IN') return 'Bought In';
    if (type === 'RETURN_CHIPS') return 'Returned';
    return type;
  };

  // Sort newest first
  const sortedTransactions = [...transactions].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <>
      <div 
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 60,
          animation: 'fadeIn 0.2s ease-out'
        }}
        onClick={onClose}
      />
      
      <div 
        className="glass-panel"
        style={{
          position: 'fixed',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          maxWidth: '500px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 70,
          background: 'var(--bg-dark)',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={20} className="text-muted"/>
            Transaction Log
          </h2>
          <button className="btn-icon btn-outline" style={{ border: 'none' }} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div style={{ padding: '1.5rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {sortedTransactions.length === 0 ? (
            <p className="text-muted" style={{ textAlign: 'center', padding: '2rem 0' }}>
              No transactions recorded yet.
            </p>
          ) : (
            sortedTransactions.map(tx => (
              <div 
                key={tx.id} 
                style={{ 
                  background: 'var(--bg-card)', 
                  padding: '1rem', 
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                    {getPlayerName(tx.playerId)}
                  </p>
                  <p className="text-muted" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    {formatDate(tx.timestamp)}
                  </p>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <p style={{ 
                    fontWeight: '700', 
                    color: getActionColor(tx.type),
                    marginBottom: '0.25rem'
                  }}>
                    {getActionText(tx.type)}
                  </p>
                  <p style={{ fontSize: '1.125rem', fontWeight: '800' }}>
                    {formatINR(tx.amount)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
