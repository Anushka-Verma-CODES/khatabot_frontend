import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: {
    direction: 'up' | 'down' | 'neutral';
    value: string | number;
    label?: string;
  };
  loading?: boolean;
}

export const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  loading = false,
}: StatCardProps) => {
  if (loading) {
    return (
      <Card className="h-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">
            <Skeleton className="h-4 w-32" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-24" />
          {trend && (
            <div className="flex items-center space-x-2 text-sm">
              <Skeleton className="h-3 w-3 rounded-full" />
              <Skeleton className="h-4 w-20" />
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  const formatValue = typeof value === 'number' ? value.toLocaleString() : value;
  const formatTrendValue =
    typeof trend?.value === 'number' ? trend.value.toLocaleString() : trend?.value;

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="text-2xl font-bold">{formatValue}</div>
            <CardDescription className="text-sm text-muted-foreground">
              {trend?.label}
            </CardDescription>
          </div>
          <div className="h-8 w-8 flex items-center justify-center bg-primary/10 rounded-md">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        </div>
        {trend && (
          <div className="flex items-center space-x-2 text-sm">
            {trend.direction === 'up' && (
              <TrendingUp className="h-3 w-3 text-success" />
            )}
            {trend.direction === 'down' && (
              <TrendingDown className="h-3 w-3 text-destructive" />
            )}
            {trend.direction === 'neutral' && (
              <Activity className="h-3 w-3 text-muted-foreground" />
            )}
            <span>
              {formatTrendValue}{trend.label ? ` ${trend.label}` : ''}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};