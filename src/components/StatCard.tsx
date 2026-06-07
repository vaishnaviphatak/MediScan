import { Activity, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'critical';
}

const variantStyles = {
  default: 'bg-card border-border',
  primary: 'gradient-card text-primary-foreground',
  success: 'bg-status-normal-bg border-status-normal/30',
  warning: 'bg-status-warning-bg border-status-warning/30',
  critical: 'bg-status-critical-bg border-status-critical/30',
};

const iconStyles = {
  default: 'bg-primary/10 text-primary',
  primary: 'bg-primary-foreground/20 text-primary-foreground',
  success: 'bg-status-normal/10 text-status-normal',
  warning: 'bg-status-warning/10 text-status-warning',
  critical: 'bg-status-critical/10 text-status-critical',
};

const textStyles = {
  default: 'text-foreground',
  primary: 'text-primary-foreground',
  success: 'text-status-normal',
  warning: 'text-status-warning',
  critical: 'text-status-critical',
};

export default function StatCard({ title, value, subtitle, icon: Icon, trend, trendValue, variant = 'default' }: StatCardProps) {
  return (
    <div className={cn('rounded-xl border p-5 card-shadow animate-fade-in', variantStyles[variant])}>
      <div className="flex items-start justify-between">
        <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg', iconStyles[variant])}>
          <Icon className="h-5 w-5" />
        </div>
        {trend && trendValue && (
          <div className={cn('flex items-center gap-1 text-xs font-medium', trend === 'up' ? 'text-status-normal' : trend === 'down' ? 'text-status-critical' : 'text-muted-foreground')}>
            {trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {trendValue}
          </div>
        )}
      </div>
      <div className="mt-4">
        <div className={cn('font-display text-2xl font-bold', variant === 'primary' ? 'text-primary-foreground' : 'text-foreground')}>{value}</div>
        <div className={cn('mt-0.5 text-sm font-medium', variant === 'primary' ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{title}</div>
        {subtitle && <div className={cn('mt-1 text-xs', variant === 'primary' ? 'text-primary-foreground/60' : 'text-muted-foreground/70')}>{subtitle}</div>}
      </div>
    </div>
  );
}
