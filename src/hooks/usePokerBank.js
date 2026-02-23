import { useState, useEffect, useCallback } from 'react';
import { ACTIONS, STORAGE_KEY } from '../utils/constants';

// Help generate unique IDs
const generateId = () => crypto.randomUUID();

const initialState = {
  players: [], // { id, name, totalBuyIn, totalReturned, currentBalance }
  transactions: [], // { id, playerId, type, amount, timestamp, previousBalance }
  gameActive: true,
};

export const usePokerBank = () => {
  // Initialize state from localStorage or use initialState
  const [state, setState] = useState(() => {
    try {
      const savedState = localStorage.getItem(STORAGE_KEY);
      if (savedState) {
        return JSON.parse(savedState);
      }
    } catch (error) {
      console.error("Failed to load state from local storage", error);
    }
    return initialState;
  });

  // Save state to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save state to local storage", error);
    }
  }, [state]);

  const addPlayer = useCallback((name, initialBuyIn) => {
    setState((prevState) => {
      const playerId = generateId();
      const amount = Number(initialBuyIn) || 0;
      
      const newPlayer = {
        id: playerId,
        name: name,
        totalBuyIn: amount,
        totalReturned: 0,
        currentBalance: amount,
      };

      const transaction = {
        id: generateId(),
        playerId,
        type: ACTIONS.ADD_BUY_IN,
        amount,
        timestamp: Date.now(),
        previousBalance: 0,
      };

      return {
        ...prevState,
        players: [...prevState.players, newPlayer],
        transactions: amount > 0 ? [...prevState.transactions, transaction] : prevState.transactions,
      };
    });
  }, []);

  const editPlayer = useCallback((playerId, newName) => {
    setState((prevState) => {
      const playerIndex = prevState.players.findIndex(p => p.id === playerId);
      if (playerIndex === -1) return prevState;

      const updatedPlayers = [...prevState.players];
      updatedPlayers[playerIndex] = { ...updatedPlayers[playerIndex], name: newName };

      return { ...prevState, players: updatedPlayers };
    });
  }, []);

  const deletePlayer = useCallback((playerId) => {
    setState((prevState) => {
      const playerIndex = prevState.players.findIndex(p => p.id === playerId);
      if (playerIndex === -1) return prevState;
      
      const player = prevState.players[playerIndex];
      // Only allow deletion if their balance and history are effectively zero, 
      // or if you want to hard delete them (we'll allow hard delete but warn in UI)
      
      const updatedPlayers = prevState.players.filter(p => p.id !== playerId);
      // We don't delete transactions to keep the bank math sound if they had past interactions,
      // but in a real scenario you might want to mark them "deleted". For this scope, leaving them is fine.
      
      return { ...prevState, players: updatedPlayers };
    });
  }, []);

  const addBuyIn = useCallback((playerId, amount) => {
    setState((prevState) => {
      const numAmount = Number(amount);
      if (numAmount <= 0) return prevState;

      const playerIndex = prevState.players.findIndex(p => p.id === playerId);
      if (playerIndex === -1) return prevState;

      const player = prevState.players[playerIndex];
      const previousBalance = player.currentBalance;

      const updatedPlayer = {
        ...player,
        totalBuyIn: player.totalBuyIn + numAmount,
        currentBalance: player.currentBalance + numAmount,
      };

      const updatedPlayers = [...prevState.players];
      updatedPlayers[playerIndex] = updatedPlayer;

      const transaction = {
        id: generateId(),
        playerId,
        type: ACTIONS.ADD_BUY_IN,
        amount: numAmount,
        timestamp: Date.now(),
        previousBalance,
      };

      return {
        ...prevState,
        players: updatedPlayers,
        transactions: [...prevState.transactions, transaction],
      };
    });
  }, []);

  const returnChips = useCallback((playerId, amount) => {
    setState((prevState) => {
      const numAmount = Number(amount);
      if (numAmount <= 0) return prevState;

      const playerIndex = prevState.players.findIndex(p => p.id === playerId);
      if (playerIndex === -1) return prevState;

      const player = prevState.players[playerIndex];
      const previousBalance = player.currentBalance;

      // We allow returning more than the balance technically (in case of winnings)
      // but typically currentBalance should tell us how much they owe or are owed.
      const updatedPlayer = {
        ...player,
        totalReturned: player.totalReturned + numAmount,
        currentBalance: player.currentBalance - numAmount,
      };

      const updatedPlayers = [...prevState.players];
      updatedPlayers[playerIndex] = updatedPlayer;

      const transaction = {
        id: generateId(),
        playerId,
        type: ACTIONS.RETURN_CHIPS,
        amount: numAmount,
        timestamp: Date.now(),
        previousBalance,
      };

      return {
        ...prevState,
        players: updatedPlayers,
        transactions: [...prevState.transactions, transaction],
      };
    });
  }, []);

  const undoLastTransaction = useCallback(() => {
    setState((prevState) => {
      if (prevState.transactions.length === 0) return prevState;

      const lastTransaction = prevState.transactions[prevState.transactions.length - 1];
      const { playerId, type, amount } = lastTransaction;

      const playerIndex = prevState.players.findIndex(p => p.id === playerId);
      if (playerIndex === -1) return prevState; // Shouldn't happen, but safe to check

      const player = prevState.players[playerIndex];
      let updatedPlayer = { ...player };

      // Reverse the transaction
      if (type === ACTIONS.ADD_BUY_IN) {
        // If this was their very first buy-in right when added, and we undo, 
        // they just have 0 balance but stay in the list.
        updatedPlayer.totalBuyIn -= amount;
        updatedPlayer.currentBalance -= amount;
      } else if (type === ACTIONS.RETURN_CHIPS) {
        updatedPlayer.totalReturned -= amount;
        updatedPlayer.currentBalance += amount;
      }

      const updatedPlayers = [...prevState.players];
      updatedPlayers[playerIndex] = updatedPlayer;

      const updatedTransactions = prevState.transactions.slice(0, -1);

      return {
        ...prevState,
        players: updatedPlayers,
        transactions: updatedTransactions,
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    if (window.confirm("Are you sure you want to reset the entire game? This cannot be undone.")) {
      setState(initialState);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  // Calculate totals
  const totalBank = state.players.reduce((sum, p) => sum + p.totalBuyIn, 0);
  const totalReturned = state.players.reduce((sum, p) => sum + p.totalReturned, 0);
  const totalOutstanding = totalBank - totalReturned; // Should equal sum of currentBalances

  return {
    players: state.players,
    transactions: state.transactions,
    totalBank,
    totalReturned,
    totalOutstanding,
    addPlayer,
    editPlayer,
    deletePlayer,
    addBuyIn,
    returnChips,
    undoLastTransaction,
    resetGame,
  };
};
