import { useState, useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { debounce } from 'lodash';
import { TransactionsTable } from './components/TransactionsTable';
import { useTransactions } from './hooks/useTransactions';

const queryClient = new QueryClient();

function TransactionsView() {
  const [inputValue, setInputValue] = useState('');
  const [category, setCategory] = useState('');

  const debouncedSetCategory = useMemo(
    () => debounce((value: string) => setCategory(value), 500),
    [],
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    debouncedSetCategory(e.target.value);
  };

  const { data: transactions, isLoading, error } = useTransactions(category || undefined);

  if (error) return <p>Error loading transactions.</p>;

  return (
    <div>
      <input
        type="text"
        placeholder="Filter by category..."
        value={inputValue}
        onChange={handleChange}
      />
      {isLoading ? <p>Loading...</p> : <TransactionsTable transactions={transactions ?? []} />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <h1>Acme Corp Transactions</h1>
        <TransactionsView />
      </div>
    </QueryClientProvider>
  );
}

export default App;