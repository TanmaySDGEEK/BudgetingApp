import { useBudget } from '../context/BudgetContext';
import './DashboardMetrics.css';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export default function DashboardMetrics() {
  const { balance, totalIncome, totalExpense } = useBudget();

  return (
    <div className="metrics-container">
      {/* Total Balance Card */}
      <div className="metric-card balance-card glass-panel">
        <div className="metric-header">
          <span className="metric-icon">💎</span>
          <h3>Total Balance</h3>
        </div>
        <div className="metric-value gradient-text">
          {formatCurrency(balance)}
        </div>
        <div className="metric-decoration glow-primary"></div>
      </div>

      <div className="metrics-row">
        {/* Income Card */}
        <div className="metric-card income-card glass-panel">
          <div className="metric-header">
            <span className="metric-icon income-icon">📈</span>
            <h3>Income</h3>
          </div>
          <div className="metric-value text-income">
            {formatCurrency(totalIncome)}
          </div>
          <div className="metric-decoration glow-income"></div>
        </div>

        {/* Expense Card */}
        <div className="metric-card expense-card glass-panel">
          <div className="metric-header">
            <span className="metric-icon expense-icon">📉</span>
            <h3>Expenses</h3>
          </div>
          <div className="metric-value text-expense">
            {formatCurrency(totalExpense)}
          </div>
          <div className="metric-decoration glow-expense"></div>
        </div>
      </div>
    </div>
  );
}
