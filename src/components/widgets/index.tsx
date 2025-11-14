import { Widget, CalendarEvent } from '@/types';
import { ClockWidget } from './ClockWidget';
import { NoteWidget } from './NoteWidget';
import { CalendarWidget } from './CalendarWidget';
import { CounterWidget } from './CounterWidget';
import { SystemInfoWidget } from './SystemInfoWidget';
import { IconWidget } from './IconWidget';
import { TitleWidget } from './TitleWidget';

interface WidgetRendererProps {
  widget: Widget;
  isEditMode: boolean;
  events: CalendarEvent[];
  onContentChange?: (content: string) => void;
}

export function WidgetRenderer({ widget, isEditMode, events, onContentChange }: WidgetRendererProps) {
  switch (widget.type) {
    case 'clock':
      return <ClockWidget widget={widget} />;
    case 'note':
      return <NoteWidget widget={widget} isEditMode={isEditMode} onContentChange={onContentChange} />;
    case 'calendar':
      return <CalendarWidget widget={widget} events={events} />;
    case 'counter':
      return <CounterWidget widget={widget} />;
    case 'system-info':
      return <SystemInfoWidget widget={widget} />;
    case 'icon':
      return <IconWidget widget={widget} isEditMode={isEditMode} />;
    case 'title':
      return <TitleWidget widget={widget} />;
    default:
      return <div>Unknown widget type</div>;
  }
}

export { WidgetWrapper } from './WidgetWrapper';
