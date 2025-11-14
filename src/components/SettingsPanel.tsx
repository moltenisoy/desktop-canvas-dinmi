import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CalendarBlank, Lightning, Image as ImageIcon, MagicWand } from '@phosphor-icons/react';
import { CalendarSection } from './settings/CalendarSection';
import { AutomationSection } from './settings/AutomationSection';
import { MediaLibrarySection } from './settings/MediaLibrarySection';
import { TemplatesSection } from './settings/TemplatesSection';
import { CalendarEvent, AutomationRule, Template, Widget } from '@/types';

interface SettingsPanelProps {
  events: CalendarEvent[];
  rules: AutomationRule[];
  onEventAdd: (event: CalendarEvent) => void;
  onEventDelete: (id: string) => void;
  onRuleAdd: (rule: AutomationRule) => void;
  onRuleToggle: (id: string) => void;
  onRuleDelete: (id: string) => void;
  onWidgetAdd: (widget: Widget) => void;
  onTemplateApply: (template: Template) => void;
}

export function SettingsPanel({
  events,
  rules,
  onEventAdd,
  onEventDelete,
  onRuleAdd,
  onRuleToggle,
  onRuleDelete,
  onWidgetAdd,
  onTemplateApply,
}: SettingsPanelProps) {
  return (
    <div className="w-full h-full bg-card border-l border-border overflow-hidden">
      <Tabs defaultValue="calendar" className="h-full flex flex-col">
        <TabsList className="w-full grid grid-cols-4 rounded-none border-b border-border bg-card">
          <TabsTrigger value="calendar" className="flex items-center gap-2">
            <CalendarBlank size={18} />
            <span className="hidden md:inline">Calendar</span>
          </TabsTrigger>
          <TabsTrigger value="automation" className="flex items-center gap-2">
            <Lightning size={18} />
            <span className="hidden md:inline">Automation</span>
          </TabsTrigger>
          <TabsTrigger value="media" className="flex items-center gap-2">
            <ImageIcon size={18} />
            <span className="hidden md:inline">Media</span>
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <MagicWand size={18} />
            <span className="hidden md:inline">Templates</span>
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-hidden">
          <TabsContent value="calendar" className="h-full m-0 p-4 overflow-y-auto">
            <CalendarSection
              events={events}
              onEventAdd={onEventAdd}
              onEventDelete={onEventDelete}
            />
          </TabsContent>

          <TabsContent value="automation" className="h-full m-0 p-4 overflow-y-auto">
            <AutomationSection
              rules={rules}
              onRuleAdd={onRuleAdd}
              onRuleToggle={onRuleToggle}
              onRuleDelete={onRuleDelete}
            />
          </TabsContent>

          <TabsContent value="media" className="h-full m-0 p-4 overflow-y-auto">
            <MediaLibrarySection onWidgetAdd={onWidgetAdd} />
          </TabsContent>

          <TabsContent value="templates" className="h-full m-0 p-4 overflow-y-auto">
            <TemplatesSection onTemplateApply={onTemplateApply} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
