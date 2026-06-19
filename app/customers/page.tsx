import { useApi } from '@/hooks/useAPI';
import { useEffect } from 'react';
import { CustomerTable } from '@/components/customer-table';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

export default function CustomersPage() {
  const {
    data: customers,
    loading,
    error,
    execute: fetchCustomers
  } = useApi<Array<{
    id: string | number;
    name: string;
    phone: string;
    currentBalance: number;
    creditLimit: number;
  }>>();

  useEffect(() => {
    fetchCustomers('GET', '/customers');
  }, [fetchCustomers]);

  if (loading) {
    return (
      <div className="p-6">
        <Card className="h-full">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">Customers</CardTitle>
          </CardHeader>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
            </div>
            {/* Placeholder for table skeleton */}
            <div className="h-96">
              {[1, 2, 3, 4, 5].map((_, index) => (
                <div key={index} className="flex items-center space-x-3 py-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-20" />
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Card className="h-full">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">Customers</CardTitle>
          </CardHeader>
          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-md">
            <p className="text-destructive">Error loading customers: {error}</p>
          </div>
        </Card>
      </div>
    );
  }

  if (!customers || customers.length === 0) {
    return (
      <div className="p-6">
        <Card className="h-full">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">Customers</CardTitle>
          </CardHeader>
          <div className="text-center py-12">
            <p className="text-muted-foreground">No customers found.</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6">
      <Card className="h-full">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-semibold">Customers</CardTitle>
        </CardHeader>
        <CustomerTable customers={customers} rowsPerPage={10} />
      </Card>
    </div>
  );
}