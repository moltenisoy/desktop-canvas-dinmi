import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Template } from '@/types';
import { templates } from '@/lib/templates';
import { Sparkle } from '@phosphor-icons/react';

interface TemplatesSectionProps {
  onTemplateApply: (template: Template) => void;
}

export function TemplatesSection({ onTemplateApply }: TemplatesSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Templates</h2>
      <p className="text-sm text-muted-foreground">
        Choose from pre-designed layouts to get started quickly
      </p>

      <div className="grid grid-cols-1 gap-4">
        {templates.map((template) => (
          <Card key={template.id} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-medium flex items-center gap-2">
                  <Sparkle size={16} className="text-accent" weight="fill" />
                  {template.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">{template.category}</p>
              </div>
              <Button
                size="sm"
                onClick={() => onTemplateApply(template)}
              >
                Apply
              </Button>
            </div>
            <div className="text-xs text-muted-foreground">
              {template.widgets.length} widgets included
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
