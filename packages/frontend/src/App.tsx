import { useState, useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { debounce } from 'lodash';
import { TransactionsTable, ConvertedTransactionsTable } from './components';
import { useTransactions, useConvertedTransactions } from './hooks';

const queryClient = new QueryClient();

function TransactionsView() {
  const [inputValue, setInputValue] = useState('');
  const [category, setCategory] = useState('');
  const [convertCurrency, setConvertCurrency] = useState('');

  const debouncedSetCategory = useMemo(
    () => debounce((value: string) => setCategory(value), 400),
    [],
  );

  const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    debouncedSetCategory(e.target.value);
  };

  const { data: transactions, isLoading } = useTransactions(category || undefined);
  const { data: convertedTransactions, isLoading: isConverting } = useConvertedTransactions(convertCurrency || undefined);

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Filter by category..."
          value={inputValue}
          onChange={handleCategoryChange}
        />
        <select
          value={convertCurrency}
          onChange={(e) => setConvertCurrency(e.target.value)}
        >
          <option value="">Original currency</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="COP">COP</option>
        </select>
      </div>

      {convertCurrency ? (
        isConverting ? <p>Converting...</p> : <ConvertedTransactionsTable transactions={convertedTransactions ?? []} />
      ) : (
        isLoading ? <p>Loading...</p> : <TransactionsTable transactions={transactions ?? []} />
      )}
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