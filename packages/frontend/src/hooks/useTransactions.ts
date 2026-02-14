import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { components } from '../generated/api-types';
import { API_BASE_URL } from '../config';

type Transaction = components['schemas']['TransactionResponseDto'];

export function useTransactions(category?: string) {
  return useQuery({
    queryKey: ['transactions', category],
    queryFn: async () => {
      const params = category ? { category } : undefined;
      const { data } = await axios.get<Transaction[]>(`${API_BASE_URL}/transactions`, { params });
      return data;
    },
  });
}