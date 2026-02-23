import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export function ActionDrawer({ isOpen, onClose, type, player, onSubmit }) {
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const inputRef = useRef(null);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100); // slight delay for animation
    }
  }, [isOpen]);

  // Reset form when type changes or it closes
  useEffect(() => {
    if (!isOpen) {
      setAmount('');
      setName('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (type === 'ADD_PLAYER') {
      if (!name.trim()) return;
      onSubmit(name, amount);
    } else {
      if (!amount || isNaN(amount) || Number(amount) <= 0) return;
      onSubmit(player.id, amount);
    }
    
    onClose();
  };

  const getTitle = () => {
    if (type === 'ADD_PLAYER') return 'Add New Player';
    if (type === 'BUY_IN') return `Buy In: ${player.name}`;
    if (type === 'RETURN') return `Return Chips: ${player.name}`;
    return '';
  };

  const getButtonText = () => {
    if (type === 'ADD_PLAYER') return 'Add Player';
    if (type === 'BUY_IN') return 'Add Chips';
    if (type === 'RETURN') return 'Return Chips';
    return 'Confirm';
  };

  const getButtonClass = () => {
    if (type === 'RETURN') return 'btn-danger';
    if (type === 'BUY_IN') return 'btn-success';
    return 'btn-primary';
  };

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
      
      {/* Drawer */}
      <div 
        className="glass-panel"
        style={{
          position: 'fixed',
          bottom: 0, left: 0, right: 0,
          padding: '1.5rem',
          paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          zIndex: 50,
          transform: 'translateY(0)',
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          maxWidth: '600px',
          margin: '0 auto'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem' }}>{getTitle()}</h2>
          <button className="btn-icon btn-outline" style={{ border: 'none' }} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {type === 'ADD_PLAYER' && (
            <div className="input-group">
              <label className="input-label">Player Name *</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="e.g. John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                ref={inputRef}
              />
            </div>
          )}

          <div className="input-group">
            <label className="input-label">
              {type === 'ADD_PLAYER' ? 'Initial Buy In (Optional)' : 'Amount (₹) *'}
            </label>
            <input 
              type="number" 
              className="input-field" 
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min={type === 'ADD_PLAYER' ? "0" : "1"}
              step="any"
              required={type !== 'ADD_PLAYER'}
              ref={type !== 'ADD_PLAYER' ? inputRef : null}
              inputMode="decimal" // Better mobile keyboard
            />
          </div>

          <button type="submit" className={`btn ${getButtonClass()}`} style={{ width: '100%', marginTop: '0.5rem', padding: '1rem' }}>
            {getButtonText()}
          </button>
        </form>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}} />
    </>
  );
}
