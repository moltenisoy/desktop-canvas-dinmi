import { motion } from 'framer-motion';
import { X, DotsThree } from '@phosphor-icons/react';
import { Widget } from '@/types';
import { cn } from '@/lib/utils';

interface WidgetWrapperProps {
  widget: Widget;
  isEditMode: boolean;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onPositionChange: (x: number, y: number) => void;
  children: React.ReactNode;
}

export function WidgetWrapper({
  widget,
  isEditMode,
  isSelected,
  onSelect,
  onDelete,
  onPositionChange,
  children,
}: WidgetWrapperProps) {
  return (
    <motion.div
      drag={isEditMode}
      dragMomentum={false}
      dragElastic={0}
      onDragEnd={(e, info) => {
        onPositionChange(widget.x + info.offset.x, widget.y + info.offset.y);
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      style={{
        position: 'absolute',
        left: widget.x,
        top: widget.y,
        width: widget.width,
        height: widget.height,
        cursor: isEditMode ? 'move' : 'default',
      }}
      onClick={(e) => {
        if (isEditMode) {
          e.stopPropagation();
          onSelect();
        }
      }}
      className={cn(
        'rounded-lg transition-all',
        isEditMode && 'hover:shadow-lg',
        isSelected && 'ring-2 ring-accent shadow-xl'
      )}
    >
      {isEditMode && isSelected && (
        <div className="absolute -top-10 left-0 right-0 flex items-center justify-between bg-card border border-border rounded-lg px-2 py-1 shadow-lg z-10">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <DotsThree weight="bold" />
            <span>{widget.type}</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="text-destructive hover:text-destructive/80 transition-colors"
          >
            <X size={16} weight="bold" />
          </button>
        </div>
      )}
      {children}
    </motion.div>
  );
}
