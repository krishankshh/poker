import React, { useState } from 'react';
import { formatINR } from '../utils/formatters';
import { Plus, Minus, Edit2, Trash2, CheckCircle2, X } from 'lucide-react';

export function PlayerCard({ player, onActionClick, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(player.name);

  const handleSaveEdit = () => {
    if (editName.trim() && editName !== player.name) {
      onEdit(player.id, editName.trim());
    }
    setIsEditing(false);
  };
  
  // Decide the color of the current balance
  // Usually positive means they have chips (they owe the bank this much if they cash out 0)
  // If they somehow return more than they bought in (winnings), balance drops below 0.
  // We'll just style it neutral if 0, success/warning if positive.
  
  return (
    <div className="glass-panel" style={{ 
      padding: '1.25rem',
      display: 'flex', 
      flexDirection: 'column',
      gap: '1rem',
      position: 'relative'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          {isEditing ? (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.25rem' }}>
              <input 
                type="text" 
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                style={{ 
                  background: 'rgba(255,255,255,0.8)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.25rem 0.5rem',
                  fontSize: '1rem',
                  width: '120px',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
                autoFocus
              />
              <button 
                className="btn-icon" 
                style={{ background: 'var(--color-success)', color: 'white', border: 'none' }}
                onClick={handleSaveEdit}
              >
                <CheckCircle2 size={16} />
              </button>
              <button 
                className="btn-icon" 
                style={{ background: 'var(--color-danger)', color: 'white', border: 'none' }}
                onClick={() => { setIsEditing(false); setEditName(player.name); }}
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.25rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>
                {player.name}
              </h3>
              <button 
                onClick={() => setIsEditing(true)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <Edit2 size={14} />
              </button>
            </div>
          )}
          
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>
            Total In: <span className="text-success">{formatINR(player.totalBuyIn)}</span>
          </p>
        </div>
        
        
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <p className="text-muted" style={{ fontSize: '0.75rem', margin: 0 }}>Balance</p>
            {/* Delete Player Button - Only show if balance is 0 to avoid messing up ledger */}
            {player.currentBalance === 0 && player.totalBuyIn === 0 && (
              <button 
                onClick={() => onDelete(player.id)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-danger)', padding: 0 }}
                title="Remove Player"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
          <p style={{ 
            fontSize: '1.25rem', 
            fontWeight: '700',
            color: player.currentBalance > 0 ? 'var(--color-warning)' : 'var(--text-main)'
          }}>
            {formatINR(player.currentBalance)}
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
        <button 
          className="btn" 
          style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)', border: '1px solid currentColor' }}
          onClick={() => onActionClick(player, 'BUY_IN')}
        >
          <Plus size={16} /> Add Chips
        </button>
        <button 
          className="btn"
          style={{ background: 'var(--color-danger-bg)', color: 'var(--color-danger)', border: '1px solid currentColor' }}
          onClick={() => onActionClick(player, 'RETURN')}
          disabled={player.currentBalance <= 0 && player.totalBuyIn === 0} // Prevent returning if they never bought in
        >
          <Minus size={16} /> Return
        </button>
      </div>
    </div>
  );
}
