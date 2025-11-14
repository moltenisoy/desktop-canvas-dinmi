import { Card } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Widget, CalendarEvent } from '@/types';
import { useState } from 'react';

interface CalendarWidgetProps {
  widget: Widget;
  events: CalendarEvent[];
}

export function CalendarWidget({ widget, events }: CalendarWidgetProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const eventDates = events.map(event => new Date(event.startDate));

  return (
    <Card className="w-full h-full bg-card/50 backdrop-blur-sm border-border p-4 flex items-center justify-center">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md"
        modifiers={{
          hasEvent: eventDates
        }}
        modifiersClassNames={{
          hasEvent: 'bg-primary/20 font-bold'
        }}
      />
    </Card>
  );
}
