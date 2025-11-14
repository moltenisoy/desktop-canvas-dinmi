import { Widget, CalendarEvent } from '@/types';
import { WidgetRenderer, WidgetWrapper } from './widgets';
import { AnimatePresence } from 'framer-motion';

interface CanvasProps {
  widgets: Widget[];
  isEditMode: boolean;
  events: CalendarEvent[];
  selectedWidgetId: string | null;
  onWidgetSelect: (id: string) => void;
  onWidgetDelete: (id: string) => void;
  onWidgetMove: (id: string, x: number, y: number) => void;
  onWidgetContentChange: (id: string, content: string) => void;
}

export function Canvas({
  widgets,
  isEditMode,
  events,
  selectedWidgetId,
  onWidgetSelect,
  onWidgetDelete,
  onWidgetMove,
  onWidgetContentChange,
}: CanvasProps) {
  return (
    <div
      className="relative w-full h-full bg-gradient-to-br from-background via-background to-card overflow-hidden"
      onClick={() => isEditMode && onWidgetSelect('')}
    >
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, oklch(0.3 0.02 260) 1px, transparent 0)', backgroundSize: '40px 40px', opacity: 0.1 }} />
      
      <AnimatePresence>
        {widgets.map((widget) => (
          <WidgetWrapper
            key={widget.id}
            widget={widget}
            isEditMode={isEditMode}
            isSelected={selectedWidgetId === widget.id}
            onSelect={() => onWidgetSelect(widget.id)}
            onDelete={() => onWidgetDelete(widget.id)}
            onPositionChange={(x, y) => onWidgetMove(widget.id, x, y)}
          >
            <WidgetRenderer
              widget={widget}
              isEditMode={isEditMode}
              events={events}
              onContentChange={(content) => onWidgetContentChange(widget.id, content)}
            />
          </WidgetWrapper>
        ))}
      </AnimatePresence>
    </div>
  );
}
