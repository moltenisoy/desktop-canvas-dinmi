import { Card } from '@/components/ui/card';
import { Widget } from '@/types';
import { Cpu, HardDrives } from '@phosphor-icons/react';

interface SystemInfoWidgetProps {
  widget: Widget;
}

export function SystemInfoWidget({ widget }: SystemInfoWidgetProps) {
  const browserInfo = navigator.userAgent.split(' ').slice(-2).join(' ');
  const platform = navigator.platform;

  return (
    <Card className="w-full h-full bg-primary/10 backdrop-blur-sm border-border p-4">
      <div className="text-sm font-semibold text-foreground mb-3">System Info</div>
      <div className="space-y-2 text-xs font-mono">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Cpu size={16} />
          <span>Platform: {platform}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <HardDrives size={16} />
          <span>{browserInfo}</span>
        </div>
      </div>
    </Card>
  );
}
