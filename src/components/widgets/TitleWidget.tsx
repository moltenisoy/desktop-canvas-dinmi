import { Card } from '@/components/ui/card';
import { Widget } from '@/types';

interface TitleWidgetProps {
  widget: Widget;
}

export function TitleWidget({ widget }: TitleWidgetProps) {
  return (
    <Card className="w-full h-full bg-transparent border-none flex items-center justify-center">
      <h1 className="text-4xl font-bold text-foreground text-center px-4">
        {widget.config.content || 'Title'}
      </h1>
    </Card>
  );
}
