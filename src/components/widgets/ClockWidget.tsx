import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Widget } from '@/types';

interface ClockWidgetProps {
  widget: Widget;
}

export function ClockWidget({ widget }: ClockWidgetProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="w-full h-full flex flex-col items-center justify-center bg-card/50 backdrop-blur-sm border-border">
      <div className="text-5xl font-bold text-foreground tracking-tight">
        {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
      </div>
      <div className="text-sm text-muted-foreground mt-2">
        {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </div>
    </Card>
  );
}
