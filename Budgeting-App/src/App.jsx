import { BudgetProvider } from './context/BudgetContext'
import DashboardMetrics from './components/DashboardMetrics'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'

function App() {
  return (
    <BudgetProvider>
      <div className="app-container">
        <header className="app-header">
          <h1 className="gradient-text">Budget App</h1>
          <div className="profile-indicator">
            <span className="profile-img"></span>
            <span className="profile-name">User Dashboard</span>
          </div>
        </header>

        <main>
          <DashboardMetrics />

          <div className="dashboard-grid">
            <div className="grid-left">
              <TransactionList />
            </div>
            <div className="grid-right">
              <TransactionForm />
            </div>
          </div>
        </main>
      </div>
    </BudgetProvider>
  )
}

export default App
