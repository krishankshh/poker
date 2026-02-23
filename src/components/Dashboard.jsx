import React from 'react';
import { formatINR } from '../utils/formatters';
import { IndianRupee, HandCoins, ArrowDownUp, CheckCircle2, History } from 'lucide-react';

export function Dashboard({ bank, onConclude, onOpenLogs }) {
  const { totalBank, totalReturned, totalOutstanding } = bank;
  
  // Health calculation (just an interesting metric: % of chips still in play vs returned)
  // If bank is 0, percentage is 0.
  const chipsInPlayPercentage = totalBank > 0 ? ((totalOutstanding / totalBank) * 100).toFixed(0) : 0;

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <HandCoins size={20} className="text-accent" style={{ color: 'var(--accent-primary)' }}/>
          Bank Summary
        </h2>
        
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* History / Logs Button */}
          {bank.transactions.length > 0 && (
            <button 
              className="btn btn-outline" 
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
              onClick={onOpenLogs}
              title="View History Log"
            >
              <History size={16} /> Logs
            </button>
          )}

          {/* Undo button if there are transactions */}
          {bank.transactions.length > 0 && (
            <button 
              className="btn btn-outline" 
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
              onClick={bank.undoLastTransaction}
              title="Undo Last Transaction"
            >
              Undo
            </button>
          )}

          {/* Conclude Game Button */}
          {bank.players.length > 0 && (
            <button 
              className="btn"
              style={{ padding: '0.5rem 0.75rem', fontSize: '0.875rem', background: 'var(--text-main)', color: 'var(--bg-dark)' }}
              onClick={onConclude}
              title="Conclude Game"
            >
              <CheckCircle2 size={16} /> Conclude
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        
        {/* Total Bank (Gross) */}
        <div style={{ 
          background: 'var(--bg-card)', 
          padding: '1rem', 
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-light)',
          borderLeft: '4px solid var(--accent-primary)'
        }}>
          <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>Total Money In Game</p>
          <p style={{ fontSize: '1.5rem', fontWeight: '700' }}>{formatINR(totalBank)}</p>
        </div>

        {/* Outstanding (Chips on table) */}
        <div style={{ 
          background: 'var(--bg-card)', 
          padding: '1rem', 
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-light)',
          borderLeft: `4px solid ${totalOutstanding > 0 ? 'var(--color-warning)' : 'var(--text-muted)'}`
        }}>
          <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>Outstanding</p>
          <p style={{ fontSize: '1.5rem', fontWeight: '700' }}>{formatINR(totalOutstanding)}</p>
        </div>

      </div>

      {/* Progress bar visual for chips returned vs in play */}
      {totalBank > 0 && (
        <div style={{ marginTop: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.5rem' }} className="text-muted">
            <span>Returned: {formatINR(totalReturned)}</span>
            <span>{chipsInPlayPercentage}% In Play</span>
          </div>
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-full)', overflow: 'hidden', display: 'flex' }}>
            <div style={{ width: `${100 - chipsInPlayPercentage}%`, background: 'var(--color-success)', transition: 'width 0.3s ease' }}></div>
            <div style={{ width: `${chipsInPlayPercentage}%`, background: 'var(--color-warning)', transition: 'width 0.3s ease' }}></div>
          </div>
        </div>
      )}

    </div>
  );
}
