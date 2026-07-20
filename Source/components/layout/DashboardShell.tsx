import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ReactNode } from 'react';

interface DashboardShellProps {
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function DashboardShell({ title, subtitle, children, className = '' }: DashboardShellProps) {
  return (
    <div className={`container mx-auto p-8 space-y-8 ${className}`}>
      <Card className="max-w-4xl mx-auto mt-8">
        <CardHeader>
          <CardTitle className="text-3xl text-primary">{title}</CardTitle>
          {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
        </CardHeader>
        <CardContent className="space-y-6">
          {children}
        </CardContent>
      </Card>
    </div>
  );
}
