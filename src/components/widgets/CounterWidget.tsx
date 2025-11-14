import { Card } from '@/components/ui/card';
import { Widget } from '@/types';
import { useEffect, useState } from 'react';

interface CounterWidgetProps {
  widget: Widget;
}

export function CounterWidget({ widget }: CounterWidgetProps) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!widget.config.targetDate) return;

    const calculateTimeLeft = () => {
      const target = new Date(widget.config.targetDate!);
      const now = new Date();
      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('Event has passed');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [widget.config.targetDate]);

  return (
    <Card className="w-full h-full bg-secondary/10 backdrop-blur-sm border-border p-4 flex flex-col items-center justify-center">
      <div className="text-sm text-muted-foreground mb-2">{widget.config.content || 'Countdown'}</div>
      <div className="text-3xl font-bold text-secondary font-mono">{timeLeft}</div>
    </Card>
  );
}
