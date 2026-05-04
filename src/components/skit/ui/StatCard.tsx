import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isUp: boolean;
  };
  className?: string;
}

export function StatCard({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  trend,
  className 
}: StatCardProps) {
  return (
    <Card className={cn("bg-zinc-900/50 border-white/5 backdrop-blur-xl rounded-3xl", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-zinc-400">
          {title}
        </CardTitle>
        <div className="p-2 bg-white/5 rounded-xl border border-white/5">
          <Icon size={16} className="text-white" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold tracking-tight text-white">{value}</div>
        {(description || trend) && (
          <div className="flex items-center gap-2 mt-1">
            {trend && (
              <span className={cn(
                "text-xs font-medium",
                trend.isUp ? "text-emerald-400" : "text-rose-400"
              )}>
                {trend.isUp ? '+' : '-'}{trend.value}
              </span>
            )}
            {description && (
              <p className="text-xs text-zinc-500">
                {description}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
