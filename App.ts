import React, { useState, useEffect, useMemo, FormEvent } from 'react';
import { TrendingUp, TrendingDown, Wallet, Trash2, Plus, Printer } from 'lucide-react';

// --- TypeScript Type Definition ---
type Transaction = {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
};

// --- Helper Functions ---

/**
 * Formats a number as currency (USD).
 * @param amount - The number to format.
 * @returns A string like "$1,234.56".
 */
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Gets transactions from localStorage.
 * @returns An array of Transaction objects.
 */
const getSavedTransactions = (): Transaction[] => {
  const saved = localStorage.getItem('finance_transactions');
  if (saved) {
    // Add basic type validation during parse
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed as Transaction[];
      }
    } catch (e) {
      console.error("Failed to parse transactions from localStorage", e);
      return [];
    }
  }
  return [];
};

/**
 * Saves transactions to localStorage.
 * @param transactions - The array of Transaction objects to save.
 */
const saveTransactions = (transactions: Transaction[]) => {
  localStorage.setItem('finance_transactions', JSON.stringify(transactions));
};


// --- React Components ---

/**
 * SummaryCard Component
 * Displays a single metric (e.g., Income, Balance).
 */
interface SummaryCardProps {
  title: string;
  amount: number;
  icon: React.ReactNode;
  colorClass: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, amount, icon, colorClass }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg flex items-center space-x-4">
    <div className={`p-3 rounded-full ${colorClass} bg-opacity-10`}>
      {React.cloneElement(icon as React.ReactElement, { className: `w-6 h-6 ${colorClass}` })}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className={`text-2xl font-semibold ${colorClass}`}>
        {formatCurrency(amount)}
      </p>
    </div>
  </div>
);

/**
 * TransactionForm Component
 * Form for adding a new transaction.
 */
interface TransactionFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onAddTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const numAmount = parseFloat(amount);
    if (!description.trim() || isNaN(numAmount) || numAmount <= 0) {
      // Basic validation
      alert("Please enter a valid description and a positive amount.");
      return;
    }

    onAddTransaction({
      description,
      amount: numAmount,
      type,
    });

    // Reset form
    setDescription('');
    setAmount('');
    setType('income');
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Description Input */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Salary, Groceries..."
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            required
          />
        </div>

        {/* Amount Input */}
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
            Amount
          </label>
          <input
            id="amount"
            type="number"
            step="0.01"
            min="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            required
          />
        </div>

        {/* Type Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Type</label>
          <div className="mt-1 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setType('income')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                type === 'income'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              } transition-colors`}
            >
              Income
            </button>
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                type === 'expense'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              } transition-colors`}
            >
              Expense
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 font-medium"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Transaction
        </button>
      </form>
    </div>
  );
};

/**
 * TransactionList Component
 * Displays a list of all transactions.
 */
interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDeleteTransaction }) => {
  // Show newest transactions first
  const sortedTransactions = [...transactions].reverse();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Transaction History</h2>
      {sortedTransactions.length === 0 ? (
        <p className="text-gray-500 text-center py-4">No transactions yet.</p>
      ) : (
        <ul className="space-y-3 max-h-96 overflow-y-auto pr-2">
          {sortedTransactions.map((tx) => (
            <li
              key={tx.id}
              className={`flex items-center justify-between p-4 rounded-lg shadow-sm ${
                tx.type === 'income' ? 'border-l-4 border-green-500' : 'border-l-4 border-red-500'
              } bg-gray-50`}
            >
              <div className="flex-1">
                <p className="font-medium text-gray-900">{tx.description}</p>
                <p className="text-sm text-gray-500">
                  {new Date(tx.date).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`font-semibold ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.type === 'income' ? '+' : '-'}
                  {formatCurrency(tx.amount)}
                </span>
                <button
                  onClick={() => onDeleteTransaction(tx.id)}
                  className="no-print text-gray-400 hover:text-red-600 p-1 rounded-full hover:bg-red-100 transition-colors"
                  aria-label="Delete transaction"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/**
 * Main App Component
 */
const App: React.FC = () => {
  // --- State ---
  // Initialize state from localStorage
  const [transactions, setTransactions] = useState<Transaction[]>(getSavedTransactions);

  // --- Effects ---
  // Save to localStorage whenever transactions change
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  // Inject print-specific styles
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @media print {
        .no-print {
          display: none !important;
        }
        /* Reset styles for printing */
        body {
          background-color: #fff !important;
        }
        main {
          padding-top: 0 !important;
          margin-top: 0 !important;
        }
        .shadow-lg {
          box-shadow: none !important;
          border: 1px solid #ddd !important;
        }
        .bg-white, .bg-gray-50 {
          background-color: #fff !important;
        }
        /* Ensure text is visible */
        .text-gray-500, .text-gray-700, .text-gray-800, .text-gray-900 {
          color: #000 !important;
        }
        .text-green-600 { color: #16a34a !important; }
        .text-red-600 { color: #dc2626 !important; }
        .text-blue-600 { color: #2563eb !important; }
        .border-l-4 {
           border-color: #aaa !important; /* Simplify border */
        }
      }
    `;
    document.head.appendChild(style);
    // Cleanup function to remove the style when component unmounts
    return () => {
      document.head.removeChild(style);
    };
  }, []); // Empty dependency array means this runs once on mount

  // --- Derived State (Calculations) ---
  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;

    for (const tx of transactions) {
      if (tx.type === 'income') {
        income += tx.amount;
      } else {
        expense += tx.amount;
      }
    }

    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
    };
  }, [transactions]);

  // --- Event Handlers ---
  const handleAddTransaction = (newTxData: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...newTxData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setTransactions((prevTransactions) => [...prevTransactions, newTransaction]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((tx) => tx.id !== id)
    );
  };

  // --- Render ---
  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <header className="bg-white shadow-sm no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-700">
            React Finance Manager
          </h1>
          <button
            onClick={() => window.print()}
            className="no-print flex items-center space-x-2 p-2 px-4 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            title="Print or Save as PDF"
          >
            <Printer className="w-5 h-5" />
            <span>Export Report (PDF)</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Summary Section */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SummaryCard
              title="Total Income"
              amount={totalIncome}
              icon={<TrendingUp />}
              colorClass="text-green-600"
            />
            <SummaryCard
              title="Total Expense"
              amount={totalExpense}
              icon={<TrendingDown />}
              colorClass="text-red-600"
            />
            <SummaryCard
              title="Current Balance"
              amount={balance}
              icon={<Wallet />}
              colorClass={balance >= 0 ? "text-blue-600" : "text-red-600"}
            />
          </div>
        </section>

        {/* Main Content Section (Form & List) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1: Add Transaction */}
          <aside className="no-print">
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </aside>

          {/* Column 2: Transaction History */}
          <article>
            <TransactionList
              transactions={transactions}
              onDeleteTransaction={handleDeleteTransaction}
            />
          </article>
        </section>
      </main>
    </div>
  );
};

export default App;
