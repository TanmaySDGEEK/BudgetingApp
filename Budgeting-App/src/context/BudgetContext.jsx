import { createContext, useContext, useEffect, useState } from 'react';

const BudgetContext = createContext();

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
};

export const BudgetProvider = ({ children }) => {
  // Initialize state from local storage or default to an empty array
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('budget_transactions');
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, current) => acc + parseFloat(current.amount), 0);
    
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, current) => acc + parseFloat(current.amount), 0);

  const balance = totalIncome - totalExpense;

  // Persist transactions explicitly
  useEffect(() => {
    localStorage.setItem('budget_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([{
        ...transaction,
        id: crypto.randomUUID(),
        date: new Date().toISOString()
    }, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };
  
  const value = {
    transactions,
    addTransaction,
    deleteTransaction,
    totalIncome,
    totalExpense,
    balance
  };

  return (
    <BudgetContext.Provider value={value}>
      {children}
    </BudgetContext.Provider>
  );
};
