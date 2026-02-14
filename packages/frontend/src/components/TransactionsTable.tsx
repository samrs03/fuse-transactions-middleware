import type { components } from '../generated/api-types';

type Transaction = components['schemas']['TransactionResponseDto'];

interface TransactionsTableProps {
  transactions: Transaction[];
}

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  if (transactions.length === 0) {
    return <p>No transactions found.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Description</th>
          <th>Amount</th>
          <th>Currency</th>
          <th>Date</th>
          <th>Merchant</th>
          <th>Category</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((txn) => (
          <tr key={txn.txnId}>
            <td>{txn.txnId}</td>
            <td>{txn.rawDescription}</td>
            <td>{txn.amount}</td>
            <td>{txn.currency}</td>
            <td>{txn.date ?? 'Unknown'}</td>
            <td>{txn.merchantName ?? 'Unmatched'}</td>
            <td>{txn.category ?? 'Uncategorized'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}