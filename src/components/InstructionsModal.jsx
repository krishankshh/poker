import React from 'react';
import { X, HandCoins, ArrowDownUp, CheckCircle2, UserPlus, Info } from 'lucide-react';
import { formatINR } from '../utils/formatters';

export function InstructionsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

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
          overflowY: 'auto',
          padding: '1.5rem',
          zIndex: 70,
          background: 'var(--bg-dark)',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Info size={24} style={{ color: 'var(--accent-primary)' }}/>
            How to Use This App
          </h2>
          <button className="btn-icon btn-outline" style={{ border: 'none' }} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ 
              background: 'var(--accent-primary)', 
              color: 'white', 
              width: '32px', height: '32px', 
              borderRadius: '50%', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, fontWeight: 'bold'
            }}>1</div>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Add Players</h3>
              <p className="text-muted" style={{ fontSize: '0.875rem', lineHeight: '1.5' }}>
                Use the <strong style={{ color: 'var(--text-main)' }}><UserPlus size={14} style={{display:'inline', verticalAlign:'text-bottom'}}/> New Player</strong> button to add everyone sitting at the table. You can give them an initial buy-in right away, or leave it at zero.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ 
              background: 'var(--accent-primary)', 
              color: 'white', 
              width: '32px', height: '32px', 
              borderRadius: '50%', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, fontWeight: 'bold'
            }}>2</div>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Manage Chips during the Game</h3>
              <p className="text-muted" style={{ fontSize: '0.875rem', lineHeight: '1.5' }}>
                When someone hands you cash, click their <strong style={{ color: 'var(--color-success)' }}>Buy In</strong> button. 
                <br/><br/>
                When someone leaves the table and gives you their chips, click <strong style={{ color: 'var(--color-danger)' }}>Return</strong>. 
                (If they won money, just enter the total value of the chips they hand you. The app handles the math!)
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ 
              background: 'var(--accent-primary)', 
              color: 'white', 
              width: '32px', height: '32px', 
              borderRadius: '50%', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, fontWeight: 'bold'
            }}>3</div>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Track the Dashboard</h3>
              <p className="text-muted" style={{ fontSize: '0.875rem', lineHeight: '1.5' }}>
                <strong>Total Money In Game:</strong> The total physical cash/transfers you are holding as the Banker. 
                <br/>
                <strong>Outstanding:</strong> The value of the chips still sitting in front of players on the table.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ 
              background: 'var(--accent-primary)', 
              color: 'white', 
              width: '32px', height: '32px', 
              borderRadius: '50%', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, fontWeight: 'bold'
            }}>4</div>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Verify & Conclude</h3>
              <p className="text-muted" style={{ fontSize: '0.875rem', lineHeight: '1.5' }}>
                At the end of the night, everyone must Return their chips. 
                Click <strong style={{ color: 'var(--text-main)' }}><CheckCircle2 size={14} style={{display:'inline', verticalAlign:'text-bottom'}}/> Conclude Game</strong> to settle up. The app will tell you exactly who needs to pay whom to make the math perfect!
              </p>
            </div>
          </div>
          
        </div>

        <button 
          className="btn btn-primary" 
          style={{ width: '100%', marginTop: '2rem', padding: '1rem' }}
          onClick={onClose}
        >
          Got it!
        </button>

      </div>
    </>
  );
}
