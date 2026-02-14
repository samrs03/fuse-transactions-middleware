import type { components } from '../generated/api-types';

type ConvertedTransaction = components['schemas']['ConvertedTransactionResponseDto'];

interface ConvertedTransactionsTableProps {
  transactions: ConvertedTransaction[];
}

export function ConvertedTransactionsTable({ transactions }: ConvertedTransactionsTableProps) {
  if (transactions.length === 0) {
    return <p>No transactions found.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Description</th>
          <th>Original Amount</th>
          <th>Converted Amount</th>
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
            <td>{txn.originalAmount} {txn.originalCurrency}</td>
            <td>{txn.convertedAmount} {txn.convertedCurrency}</td>
            <td>{txn.date ?? 'Unknown'}</td>
            <td>{txn.merchantName ?? 'Unmatched'}</td>
            <td>{txn.category ?? 'Uncategorized'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}