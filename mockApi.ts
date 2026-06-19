// Mock API data for frontend-only development
export const mockStats = {
  total_outstanding: 125000,
  active_customers: 42,
  today_entries: 18,
  limit_breaches: 3
};

export const mockActivity = [
  {
    id: 1,
    customer: "Acme Corporation",
    amount: 5000,
    type: "Credit",
    timestamp: "2026-06-19T10:30:00Z"
  },
  {
    id: 2,
    customer: "Beta Ltd",
    amount: 3200,
    type: "Debit",
    timestamp: "2026-06-19T09:15:00Z"
  },
  {
    id: 3,
    customer: "Gamma Inc",
    amount: 7500,
    type: "Credit",
    timestamp: "2026-06-19T08:45:00Z"
  },
  {
    id: 4,
    customer: "Delta LLC",
    amount: 2100,
    type: "Debit",
    timestamp: "2026-06-19T07:20:00Z"
  },
  {
    id: 5,
    customer: "Epsilon Solutions",
    amount: 4800,
    type: "Credit",
    timestamp: "2026-06-18T16:45:00Z"
  }
];

export const mockCustomers = [
  {
    id: 1,
    name: "John Smith",
    phone: "555-0101",
    currentBalance: 1500,
    creditLimit: 5000
  },
  {
    id: 2,
    name: "Jane Doe",
    phone: "555-0102",
    currentBalance: 4200,
    creditLimit: 5000
  },
  {
    id: 3,
    name: "Bob Johnson",
    phone: "555-0103",
    currentBalance: 4800,
    creditLimit: 5000
  },
  {
    id: 4,
    name: "Alice Williams",
    phone: "555-0104",
    currentBalance: 250,
    creditLimit: 3000
  },
  {
    id: 5,
    name: "Charlie Brown",
    phone: "555-0105",
    currentBalance: 5200,
    creditLimit: 5000
  },
  {
    id: 6,
    name: "Diana Prince",
    phone: "555-0106",
    currentBalance: 800,
    creditLimit: 4000
  },
  {
    id: 7,
    name: "Edward Stark",
    phone: "555-0107",
    currentBalance: 3500,
    creditLimit: 4000
  },
  {
    id: 8,
    name: "Fiona Clark",
    phone: "555-0108",
    currentBalance: 100,
    creditLimit: 2000
  }
];

// Mock API delay to simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockFetchApi = async <T>(endpoint: string, options: RequestInit = {}): Promise<{ data: T | null; error: string | null; status: number }> => {
  // Simulate network delay
  await delay(800);

  try {
    if (endpoint === '/stats') {
      return {
        data: mockStats as T,
        error: null,
        status: 200
      };
    }

    if (endpoint === '/activity') {
      return {
        data: mockActivity as T,
        error: null,
        status: 200
      };
    }

    if (endpoint === '/customers') {
      return {
        data: mockCustomers as T,
        error: null,
        status: 200
      };
    }

    // Default response for unknown endpoints
    return {
      data: null,
      error: 'Endpoint not mocked',
      status: 404
    };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Mock API error',
      status: 0
    };
  }
};