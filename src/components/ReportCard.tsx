import { cn } from '@/lib/utils';
import { AlertTriangle, CheckCircle, AlertCircle, Clock } from 'lucide-react';

type Status = 'normal' | 'warning' | 'critical' | 'pending';

interface ReportValue {
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: Status;
}

interface ReportCardProps {
  patientName: string;
  reportType: string;
  date: string;
  status: Status;
  values: ReportValue[];
  doctor?: string;
}

const statusConfig = {
  normal: { label: 'Normal', icon: CheckCircle, class: 'status-normal', badge: 'bg-status-normal text-primary-foreground' },
  warning: { label: 'Attention', icon: AlertTriangle, class: 'status-warning', badge: 'bg-status-warning text-primary-foreground' },
  critical: { label: 'Critical', icon: AlertCircle, class: 'status-critical', badge: 'bg-status-critical text-primary-foreground' },
  pending: { label: 'Pending', icon: Clock, class: 'text-muted-foreground bg-muted', badge: 'bg-muted text-muted-foreground' },
};

const valueStatusStyles = {
  normal: 'text-status-normal',
  warning: 'text-status-warning font-semibold',
  critical: 'text-status-critical font-bold',
  pending: 'text-muted-foreground',
};

export default function ReportCard({ patientName, reportType, date, status, values, doctor }: ReportCardProps) {
  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <div className="rounded-xl border border-border bg-card card-shadow overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between border-b border-border p-4">
        <div>
          <h3 className="font-display font-semibold text-foreground">{patientName}</h3>
          <p className="text-sm text-muted-foreground">{reportType} • {date}</p>
          {doctor && <p className="text-xs text-muted-foreground mt-0.5">Dr. {doctor}</p>}
        </div>
        <span className={cn('flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold', config.badge)}>
          <StatusIcon className="h-3 w-3" />
          {config.label}
        </span>
      </div>
      <div className="divide-y divide-border">
        {values.map((val) => (
          <div key={val.name} className="flex items-center justify-between px-4 py-3">
            <div>
              <span className="text-sm font-medium text-foreground">{val.name}</span>
              <span className="ml-2 text-xs text-muted-foreground">Ref: {val.referenceRange} {val.unit}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className={cn('text-sm', valueStatusStyles[val.status])}>
                {val.value} {val.unit}
              </span>
              {val.status !== 'normal' && val.status !== 'pending' && (
                <div className={cn('h-2 w-2 rounded-full', val.status === 'critical' ? 'bg-status-critical animate-pulse' : 'bg-status-warning')} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
