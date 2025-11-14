import { useState } from 'react';
import { useKV } from '@github/spark/hooks';
import { Canvas } from './components/Canvas';
import { SettingsPanel } from './components/SettingsPanel';
import { Button } from './components/ui/button';
import { Switch } from './components/ui/switch';
import { Label } from './components/ui/label';
import { Widget, CalendarEvent, AutomationRule, Template } from './types';
import { Pencil, X, Sidebar } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'sonner';

function App() {
  const [widgets, setWidgets] = useKV<Widget[]>('canvas-widgets', []);
  const [events, setEvents] = useKV<CalendarEvent[]>('calendar-events', []);
  const [rules, setRules] = useKV<AutomationRule[]>('automation-rules', []);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedWidgetId, setSelectedWidgetId] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  const handleWidgetAdd = (widget: Widget) => {
    setWidgets((current) => [...(current || []), widget]);
    toast.success('Widget added to canvas');
  };

  const handleWidgetDelete = (id: string) => {
    setWidgets((current) => (current || []).filter((w) => w.id !== id));
    setSelectedWidgetId(null);
    toast.success('Widget removed');
  };

  const handleWidgetMove = (id: string, x: number, y: number) => {
    setWidgets((current) =>
      (current || []).map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  };

  const handleWidgetContentChange = (id: string, content: string) => {
    setWidgets((current) =>
      (current || []).map((w) =>
        w.id === id ? { ...w, config: { ...w.config, content } } : w
      )
    );
  };

  const handleEventAdd = (event: CalendarEvent) => {
    setEvents((current) => [...(current || []), event]);
    toast.success('Event added to calendar');
  };

  const handleEventDelete = (id: string) => {
    setEvents((current) => (current || []).filter((e) => e.id !== id));
    toast.success('Event deleted');
  };

  const handleRuleAdd = (rule: AutomationRule) => {
    setRules((current) => [...(current || []), rule]);
    toast.success('Automation rule created');
  };

  const handleRuleToggle = (id: string) => {
    setRules((current) =>
      (current || []).map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const handleRuleDelete = (id: string) => {
    setRules((current) => (current || []).filter((r) => r.id !== id));
    toast.success('Rule deleted');
  };

  const handleTemplateApply = (template: Template) => {
    const newWidgets = template.widgets.map((w) => ({
      ...w,
      id: `widget-${Date.now()}-${Math.random()}`,
    }));
    setWidgets(newWidgets);
    toast.success(`Applied template: ${template.name}`);
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-background text-foreground">
      <Toaster position="top-right" />
      
      <header className="h-14 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-4 z-10">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Dynamic Canvas Desktop
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="edit-mode" className="text-sm cursor-pointer">
              Edit Mode
            </Label>
            <Switch
              id="edit-mode"
              checked={isEditMode}
              onCheckedChange={setIsEditMode}
            />
          </div>

          <Button
            variant={showSettings ? 'default' : 'outline'}
            size="sm"
            onClick={() => setShowSettings(!showSettings)}
            className="gap-2"
          >
            {showSettings ? <X size={18} /> : <Sidebar size={18} />}
            {showSettings ? 'Close' : 'Settings'}
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 relative">
          <Canvas
            widgets={widgets || []}
            isEditMode={isEditMode}
            events={events || []}
            selectedWidgetId={selectedWidgetId}
            onWidgetSelect={setSelectedWidgetId}
            onWidgetDelete={handleWidgetDelete}
            onWidgetMove={handleWidgetMove}
            onWidgetContentChange={handleWidgetContentChange}
          />

          {(widgets || []).length === 0 && !isEditMode && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center space-y-3">
                <Pencil size={48} className="mx-auto text-muted-foreground/50" weight="duotone" />
                <p className="text-muted-foreground text-lg">Your canvas is empty</p>
                <p className="text-muted-foreground/70 text-sm">
                  Open Settings and add widgets or apply a template
                </p>
              </div>
            </div>
          )}
        </div>

        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full md:w-96 h-full"
            >
              <SettingsPanel
                events={events || []}
                rules={rules || []}
                onEventAdd={handleEventAdd}
                onEventDelete={handleEventDelete}
                onRuleAdd={handleRuleAdd}
                onRuleToggle={handleRuleToggle}
                onRuleDelete={handleRuleDelete}
                onWidgetAdd={handleWidgetAdd}
                onTemplateApply={handleTemplateApply}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;