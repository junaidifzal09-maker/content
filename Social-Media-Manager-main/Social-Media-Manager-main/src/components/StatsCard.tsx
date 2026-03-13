import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant: 'primary' | 'warning' | 'success' | 'info';
  delay?: number;
}

const variantStyles = {
  primary: 'gradient-hero',
  warning: 'bg-warning',
  success: 'bg-success',
  info: 'bg-info',
};

const iconBgStyles = {
  primary: 'bg-primary-foreground/20',
  warning: 'bg-warning-foreground/20',
  success: 'bg-success-foreground/20',
  info: 'bg-info-foreground/20',
};

export function StatsCard({ title, value, icon: Icon, variant, delay = 0 }: StatsCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl p-6 text-primary-foreground shadow-lg card-hover animate-fade-in',
        variantStyles[variant]
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-90">{title}</p>
          <p className="text-4xl font-bold mt-2">{value}</p>
        </div>
        <div className={cn('p-3 rounded-lg', iconBgStyles[variant])}>
          <Icon className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
}
