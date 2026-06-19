import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useApi } from "@/hooks/useAPI";
import { useEffect } from "react";

export default function Dashboard() {
  // Hook for stats
  const {
    data: stats,
    loading: statsLoading,
    error: statsError,
    execute: executeStats
  } = useApi<{
    total_outstanding: number;
    active_customers: number;
    today_entries: number;
    limit_breaches: number;
  }>();

  // Hook for activity
  const {
    data: activity,
    loading: activityLoading,
    error: activityError,
    execute: executeActivity
  } = useApi<Array<{
    customer: string;
    amount: number;
    type: string;
    timestamp: string;
  }>>();

  // Fetch data on mount
  useEffect(() => {
    // Fetch stats
    executeStats('GET', '/stats');

    // Fetch activity
    executeActivity('GET', '/activity');
  }, [executeStats, executeActivity]);

  // Stats loading skeleton
  if (statsLoading || activityLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((_, index) => (
            <Card key={index} className="h-full">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Loading...</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((_, index) => (
                  <TableRow key={index} className="hover:bg-muted">
                    <TableCell className="w-1/4">
                      <Skeleton className="h-4 w-32" />
                    </TableCell>
                    <TableCell className="w-1/4">
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                    <TableCell className="w-1/4">
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                    <TableCell className="w-1/4 text-right">
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                  </TableRow>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Error handling
  if (statsError || activityError) {
    return (
      <div className="p-6">
        <div className="bg-destructive/10 border border-destructive/20 text-destructive rounded-md p-4">
          {statsError && <p>Error loading stats: {statsError}</p>}
          {activityError && <p>Error loading activity: {activityError}</p>}
        </div>
      </div>
    );
  }

  // Ensure data exists (should be true if not loading and no error)
  if (!stats || !activity) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Outstanding */}
        <Card className="h-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Outstanding
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">
              ${stats.total_outstanding.toLocaleString()}
            </div>
            <CardDescription className="text-sm text-muted-foreground">
              Total amount owed
            </CardDescription>
          </CardContent>
          <CardFooter>
          </CardFooter>
        </Card>

        {/* Active Customers */}
        <Card className="h-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Customers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">
              {stats.active_customers}
            </div>
            <CardDescription className="text-sm text-muted-foreground">
              Customers with activity this month
            </CardDescription>
          </CardContent>
          <CardFooter>
          </CardFooter>
        </Card>

        {/* Today's Entries */}
        <Card className="h-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Today's Entries
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">
              {stats.today_entries}
            </div>
            <CardDescription className="text-sm text-muted-foreground">
              Entries logged today
            </CardDescription>
          </CardContent>
          <CardFooter>
          </CardFooter>
        </Card>

        {/* Limit Breaches */}
        <Card className="h-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Limit Breaches
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className={`text-2xl font-bold ${stats.limit_breaches > 0 ? 'text-destructive' : 'text-success'}`}>
              {stats.limit_breaches}
            </div>
            <CardDescription className="text-sm text-muted-foreground">
              Credit limit exceeded
            </CardDescription>
          </CardContent>
          <CardFooter>
          </CardFooter>
        </Card>
      </div>

      {/* Recent Activity Table */}
      <div className="mt-6">
        <Card className="h-full">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
              {/* Optional: add refresh button */}
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-left text-xs font-semibold text-muted-foreground w-1/4">
                    Customer
                  </TableHead>
                  <TableHead className="text-left text-xs font-semibold text-muted-foreground w-1/4">
                    Amount
                  </TableHead>
                  <TableHead className="text-left text-xs font-semibold text-muted-foreground w-1/4">
                    Type
                  </TableHead>
                  <TableHead className="text-left text-xs font-semibold text-muted-foreground w-1/4 text-right">
                    Timestamp
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activity.map((item, index) => (
                  <TableRow key={index} hover className="bg-muted/50">
                    <TableCell className="w-1/4">{item.customer}</TableCell>
                    <TableCell className="w-1/4">
                      ${item.amount.toLocaleString()}
                    </TableCell>
                    <TableCell className="w-1/4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium
                          ${item.type.toLowerCase() === 'credit' ? 'bg-green/10 text-green-800' : 'bg-red/10 text-red-800'}`}
                      >
                        {item.type}
                      </span>
                    </TableCell>
                    <TableCell className="w-1/4 text-right">
                      {new Date(item.timestamp).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}