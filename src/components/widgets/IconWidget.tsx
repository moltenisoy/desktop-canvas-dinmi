import { Card } from '@/components/ui/card';
import { Widget } from '@/types';
import * as PhosphorIcons from '@phosphor-icons/react';

interface IconWidgetProps {
  widget: Widget;
  isEditMode: boolean;
}

export function IconWidget({ widget, isEditMode }: IconWidgetProps) {
  const IconComponent = widget.config.icon
    ? (PhosphorIcons as any)[widget.config.icon]
    : PhosphorIcons.Question;

  const handleClick = () => {
    if (isEditMode) return;
    
    if (widget.config.action?.type === 'launch-url' && widget.config.action.value) {
      window.open(widget.config.action.value, '_blank');
    }
  };

  return (
    <Card
      onClick={handleClick}
      className="w-full h-full bg-card/30 backdrop-blur-sm border-border flex items-center justify-center cursor-pointer hover:bg-card/50 transition-all hover:scale-105"
    >
      {IconComponent && <IconComponent size={48} className="text-primary" weight="duotone" />}
    </Card>
  );
}
