import { useBudget } from '../context/BudgetContext';
import './TransactionList.css';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export default function TransactionList() {
  const { transactions, deleteTransaction } = useBudget();

  return (
    <div className="transaction-list-container glass-panel">
      <h2>Recent Transactions</h2>
      
      {transactions.length === 0 ? (
        <div className="empty-state">
          <p>No transactions yet. Add one above!</p>
        </div>
      ) : (
        <ul className="transaction-list">
          {transactions.map((transaction) => (
            <li 
              key={transaction.id} 
              className={`transaction-item ${transaction.type}`}
            >
              <div className="transaction-info">
                <span className="transaction-desc">{transaction.description}</span>
                <span className="transaction-date">
                  {new Date(transaction.date).toLocaleDateString()}
                </span>
              </div>
              
              <div className="transaction-actions">
                <span className={`transaction-amount text-${transaction.type}`}>
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </span>
                <button 
                  onClick={() => deleteTransaction(transaction.id)}
                  className="delete-btn"
                  title="Delete transaction"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18"></path>
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
