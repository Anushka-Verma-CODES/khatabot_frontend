import { useRouter } from 'next/navigation';

// Define the base URL for the API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

// Define the response type for our API calls
interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

// Generic fetch function with error handling
async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    // Handle non-2xx responses
    if (!response.ok) {
      let errorMessage = 'An unknown error occurred';
      try {
        const errorData = await response.json();
        errorMessage = errorData.detail || errorData.message || errorMessage;
      } catch (e) {
        // If response is not JSON, use status text
        errorMessage = response.statusText || errorMessage;
      }

      return {
        data: null,
        error: errorMessage,
        status: response.status,
      };
    }

    // Parse JSON response
    const data = await response.json();

    return {
      data: data as T,
      error: null,
      status: response.status,
    };
  } catch (error) {
    // Network errors or other unexpected errors
    console.error('API request failed:', error);
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Network error',
      status: 0,
    };
  }
}

// Export specific HTTP methods
export const api = {
  get: <T>(endpoint: string, options: RequestInit = {}) =>
    fetchApi<T>(endpoint, { method: 'GET', ...options }),

  post: <T>(endpoint: string, data: any, options: RequestInit = {}) =>
    fetchApi<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
      ...options,
    }),

  put: <T>(endpoint: string, data: any, options: RequestInit = {}) =>
    fetchApi<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
      ...options,
    }),

  delete: <T>(endpoint: string, options: RequestInit = {}) =>
    fetchApi<T>(endpoint, { method: 'DELETE', ...options }),
};

// Optional: Create a hook-friendly wrapper
export const useApi = () => {
  // This hook can be used to get the API methods in a component
  // In practice, you can just import and use the api object directly
  // But if you want to encapsulate it in a hook for consistency:
  return api;
};