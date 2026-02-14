import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { components } from '../generated/api-types';
import { API_BASE_URL } from '../config';

type ConvertedTransaction = components['schemas']['ConvertedTransactionResponseDto'];

export function useConvertedTransactions(currency?: string) {
  return useQuery({
    queryKey: ['transactions-converted', currency],
    queryFn: async () => {
      const { data } = await axios.get<ConvertedTransaction[]>(
        `${API_BASE_URL}/transactions/convert`,
        { params: { currency } },
      );
      return data;
    },
    enabled: !!currency,
  });
}