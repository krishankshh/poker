import React, { useState } from 'react';
import { usePokerBank } from './hooks/usePokerBank';
import { formatINR } from './utils/formatters';
import { Dashboard } from './components/Dashboard';
import { PlayerCard } from './components/PlayerCard';
import { ActionDrawer } from './components/ActionDrawer';
import { SettlementModal } from './components/SettlementModal';
import { InstructionsModal } from './components/InstructionsModal';
import { TransactionsModal } from './components/TransactionsModal';
import { UserPlus, RefreshCw, CheckCircle2, HelpCircle } from 'lucide-react';

function App() {
  const bank = usePokerBank();

  // Modal State
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState('ADD_PLAYER'); // 'ADD_PLAYER' | 'BUY_IN' | 'RETURN'
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  
  // Settlement State
  const [settlementOpen, setSettlementOpen] = useState(false);
  
  // Instructions State
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  // Transactions Log State
  const [logsOpen, setLogsOpen] = useState(false);

  const openDrawer = (type, player = null) => {
    setDrawerType(type);
    setSelectedPlayer(player);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedPlayer(null);
  };

  const handleDrawerSubmit = (idOrName, amount) => {
    if (drawerType === 'ADD_PLAYER') {
      bank.addPlayer(idOrName, amount);
    } else if (drawerType === 'BUY_IN') {
      bank.addBuyIn(idOrName, amount);
    } else if (drawerType === 'RETURN') {
      bank.returnChips(idOrName, amount);
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="glass-panel" style={{ padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img src="/fullname.png" alt="Logo" style={{ height: '32px', objectFit: 'contain' }} />
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className="btn btn-outline btn-icon" 
            onClick={() => setInstructionsOpen(true)} 
            title="How to Use" 
            style={{ border: 'none' }}
          >
             <HelpCircle size={20} className="text-muted" />
          </button>
          <button 
            className="btn btn-outline btn-icon" 
            onClick={bank.resetGame} 
            title="Reset Game" 
            style={{ border: 'none' }}
          >
             <RefreshCw size={20} className="text-muted" />
          </button>
        </div>
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
        <Dashboard 
          bank={bank} 
          onConclude={() => setSettlementOpen(true)} 
          onOpenLogs={() => setLogsOpen(true)}
        />
        
        {/* Player List Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Players ({bank.players.length})</h2>
          <button 
            className="btn btn-primary" 
            style={{ padding: '0.5rem 1rem' }}
            onClick={() => openDrawer('ADD_PLAYER')}
          >
            <UserPlus size={16} /> New Player
          </button>
        </div>

        {/* Players List */}
        {bank.players.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }} className="glass-panel">
            <p>No players added yet.</p>
            <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Add a player to start tracking buy-ins.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingBottom: '2rem' }}>
            {bank.players.map(player => (
              <PlayerCard 
                key={player.id} 
                player={player} 
                onActionClick={(p, type) => openDrawer(type, p)} 
                onEdit={bank.editPlayer}
                onDelete={bank.deletePlayer}
              />
            ))}
          </div>
        )}
      </main>

      {/* Action Drawer (Modal) */}
      <ActionDrawer 
        isOpen={drawerOpen}
        onClose={closeDrawer}
        type={drawerType}
        player={selectedPlayer}
        onSubmit={handleDrawerSubmit}
      />
      
      {/* Settlement Modal */}
      <SettlementModal
        isOpen={settlementOpen}
        onClose={() => setSettlementOpen(false)}
        bank={bank}
      />
      
      {/* Instructions Modal */}
      <InstructionsModal 
        isOpen={instructionsOpen}
        onClose={() => setInstructionsOpen(false)}
      />

      {/* Transactions Log Modal */}
      <TransactionsModal
        isOpen={logsOpen}
        onClose={() => setLogsOpen(false)}
        transactions={bank.transactions}
        players={bank.players}
      />
    </div>
  );
}

export default App;
