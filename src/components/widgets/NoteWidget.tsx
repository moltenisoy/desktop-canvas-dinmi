import { Card } from '@/components/ui/card';
import { Widget } from '@/types';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';

interface NoteWidgetProps {
  widget: Widget;
  isEditMode: boolean;
  onContentChange?: (content: string) => void;
}

export function NoteWidget({ widget, isEditMode, onContentChange }: NoteWidgetProps) {
  const [content, setContent] = useState(widget.config.content || '');

  const handleChange = (value: string) => {
    setContent(value);
    onContentChange?.(value);
  };

  return (
    <Card className="w-full h-full bg-accent/10 backdrop-blur-sm border-border p-4 overflow-hidden">
      <Textarea
        value={content}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Write your note here..."
        className="w-full h-full bg-transparent border-none resize-none focus-visible:ring-0 text-sm"
        readOnly={!isEditMode}
      />
    </Card>
  );
}
