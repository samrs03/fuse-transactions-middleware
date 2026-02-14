import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { components } from '../generated/api-types';

type Transaction = components['schemas']['TransactionResponseDto'];

export function useTransactions(category?: string) {
  return useQuery({
    queryKey: ['transactions', category],
    queryFn: async () => {
      const params = category ? { category } : undefined;
      const { data } = await axios.get<Transaction[]>('http://localhost:3000/transactions', { params });
      return data;
    },
  });
}