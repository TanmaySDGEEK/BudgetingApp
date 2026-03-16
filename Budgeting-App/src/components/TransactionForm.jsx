import { useState } from 'react';
import { useBudget } from '../context/BudgetContext';
import './TransactionForm.css';

export default function TransactionForm() {
  const { addTransaction } = useBudget();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense'); // Default to expense

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    addTransaction({
      description,
      amount: parseFloat(amount),
      type
    });

    // Reset form
    setDescription('');
    setAmount('');
  };

  return (
    <div className="transaction-form glass-panel">
      <h2>Add New Transaction</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="type-toggle">
          <button 
            type="button" 
            className={`toggle-btn ${type === 'income' ? 'active-income' : ''}`}
            onClick={() => setType('income')}
          >
            Income
          </button>
          <button 
            type="button" 
            className={`toggle-btn ${type === 'expense' ? 'active-expense' : ''}`}
            onClick={() => setType('expense')}
          >
            Expense
          </button>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <input 
            type="text" 
            id="description" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Groceries, Salary, Rent"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount ($)</label>
          <input 
            type="number" 
            id="amount" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0.01"
            required
          />
        </div>

        <button type="submit" className="submit-btn gradient-bg">
          Add Transaction
        </button>
      </form>
    </div>
  );
}
