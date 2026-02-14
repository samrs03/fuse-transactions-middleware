import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { components } from '../generated/api-types';

type ConvertedTransaction = components['schemas']['ConvertedTransactionResponseDto'];

export function useConvertedTransactions(currency?: string) {
  return useQuery({
    queryKey: ['transactions-converted', currency],
    queryFn: async () => {
      const { data } = await axios.get<ConvertedTransaction[]>(
        'http://localhost:3000/transactions/convert',
        { params: { currency } },
      );
      return data;
    },
    enabled: !!currency,
  });
}