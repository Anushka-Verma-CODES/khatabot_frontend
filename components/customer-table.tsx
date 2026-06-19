import { useMemo, useState } from 'react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown } from 'lucide-react';

export interface Customer {
  id: string | number;
  name: string;
  phone: string;
  currentBalance: number;
  creditLimit: number;
}

export interface CustomerTableProps {
  customers: Customer[];
  rowsPerPage?: number;
}

export const CustomerTable = ({
  customers,
  rowsPerPage = 10
}: CustomerTableProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: Exclude<keyof Customer, 'id'>; direction: 'asc' | 'desc' } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Filter customers based on search term
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [customers, searchTerm]);

  // Sort customers
  const sortedCustomers = useMemo(() => {
    if (!sortConfig) return filteredCustomers;
    return [...filteredCustomers].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredCustomers, sortConfig]);

  // Paginate customers
  const totalPages = Math.max(1, Math.ceil(sortedCustomers.length / rowsPerPage));
  const paginatedCustomers = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return sortedCustomers.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedCustomers, currentPage, rowsPerPage]);

  // Determine status class and label
  const getStatus = (customer: Customer) => {
    const utilization = customer.currentBalance / customer.creditLimit;
    if (utilization > 1) {
      return { className: 'text-destructive', label: 'Over Limit' };
    } else if (utilization > 0.8) {
      return { className: 'text-warning', label: 'Near Limit' };
    } else {
      return { className: 'text-success', label: 'Safe' };
    }
  };

  // Handle sort request
  const requestSort = (key: Exclude<keyof Customer, 'id'>) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="space-y-4">
      {/* Search and Info */}
      <div className="flex justify-between items-center wrap gap-3">
        <div className="flex items-center space-x-3">
          <label htmlFor="customer-search" className="text-sm font-medium text-muted-foreground">
            Search:
          </label>
          <Input
            id="customer-search"
            placeholder="Search by name or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-56"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Showing {filteredCustomers.length} of {customers.length} customers
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead
                className={`
                  hover:bg-muted/70
                  ${sortConfig?.key === 'name'
                    ? 'bg-muted/50'
                    : ''
                  }
                  cursor-pointer
                `}
                onClick={() => requestSort('name')}
              >
                Name
                {sortConfig?.key === 'name' && (
                  <span className="ml-1 h-4 w-4 inline-block">
                    {sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                )}
              </TableHead>
              <TableHead
                className={`
                  hover:bg-muted/70
                  ${sortConfig?.key === 'phone'
                    ? 'bg-muted/50'
                    : ''
                  }
                  cursor-pointer
                `}
                onClick={() => requestSort('phone')}
              >
                Phone
                {sortConfig?.key === 'phone' && (
                  <span className="ml-1 h-4 w-4 inline-block">
                    {sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                )}
              </TableHead>
              <TableHead
                className={`
                  hover:bg-muted/70
                  ${sortConfig?.key === 'currentBalance'
                    ? 'bg-muted/50'
                    : ''
                  }
                  cursor-pointer
                `}
                onClick={() => requestSort('currentBalance')}
              >
                Current Balance
                {sortConfig?.key === 'currentBalance' && (
                  <span className="ml-1 h-4 w-4 inline-block">
                    {sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                )}
              </TableHead>
              <TableHead
                className={`
                  hover:bg-muted/70
                  ${sortConfig?.key === 'creditLimit'
                    ? 'bg-muted/50'
                    : ''
                  }
                  cursor-pointer
                `}
                onClick={() => requestSort('creditLimit')}
              >
                Credit Limit
                {sortConfig?.key === 'creditLimit' && (
                  <span className="ml-1 h-4 w-4 inline-block">
                    {sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span
                )}
              </TableHead>
              <TableHead className="text-left">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedCustomers.map((customer) => {
              const { className: statusClass, label: statusLabel } = getStatus(customer);
              return (
                <TableRow key={customer.id} hover className="bg-muted/50">
                  <TableCell>{customer.name}</TableCell>
                  <TableCell>{customer.phone}</TableCell>
                  <TableCell>${customer.currentBalance.toLocaleString()}</TableCell>
                  <TableCell>${customer.creditLimit.toLocaleString()}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusClass}`}>
                      {statusLabel}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })}
            {paginatedCustomers.length === 0 && (
              <TableRow>
                <TableCell colSpan="5" className="text-center py-4 text-muted-foreground">
                  No customers found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <div className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};