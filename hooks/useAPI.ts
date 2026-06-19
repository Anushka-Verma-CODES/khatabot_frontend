import { useCallback, useState } from 'react';
import { api, ApiResponse } from '@/api/client';

interface UseApiReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  execute: <D = any>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    endpoint: string,
    data?: D,
    options?: RequestInit
  ) => Promise<ApiResponse<T>>;
  reset: () => void;
}

/**
 * Custom hook for making API requests with loading and error states.
 * @returns Object containing data, loading, error, execute function, and reset function.
 */
export const useApi = <T = any>(): UseApiReturn<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(
    async <D = any>(
      method: 'GET' | 'POST' | 'PUT' | 'DELETE',
      endpoint: string,
      requestData?: D,
      options: RequestInit = {}
    ): Promise<ApiResponse<T>> => {
      setLoading(true);
      setError(null);

      let response: ApiResponse<T>;

      switch (method) {
        case 'GET':
          response = await api.get<T>(endpoint, options);
          break;
        case 'POST':
          response = await api.post<T>(endpoint, requestData as any, options);
          break;
        case 'PUT':
          response = await api.put<T>(endpoint, requestData as any, options);
          break;
        case 'DELETE':
          response = await api.delete<T>(endpoint, options);
          break;
        default:
          throw new Error(`Unsupported method: ${method}`);
      }

      if (response.error) {
        setError(response.error);
      } else {
        setData(response.data);
      }

      setLoading(false);
      return response;
    },
    []
  );

  const reset = useCallback(() => {
    setData(null);
    setLoading(false);
    setError(null);
  }, []);

  return { data, loading, error, execute, reset };
};