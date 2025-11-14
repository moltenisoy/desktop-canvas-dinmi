import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Widget, WidgetType } from '@/types';
import { getAllIcons, iconCategories } from '@/lib/media-library';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import * as PhosphorIcons from '@phosphor-icons/react';
import { Note, Clock, CalendarBlank, Timer, Cpu, MagicWand } from '@phosphor-icons/react';

interface MediaLibrarySectionProps {
  onWidgetAdd: (widget: Widget) => void;
}

const widgetTypes: { type: WidgetType; icon: any; label: string }[] = [
  { type: 'note', icon: Note, label: 'Note' },
  { type: 'clock', icon: Clock, label: 'Clock' },
  { type: 'calendar', icon: CalendarBlank, label: 'Calendar' },
  { type: 'counter', icon: Timer, label: 'Counter' },
  { type: 'system-info', icon: Cpu, label: 'System Info' },
  { type: 'title', icon: MagicWand, label: 'Title' },
];

export function MediaLibrarySection({ onWidgetAdd }: MediaLibrarySectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const icons = getAllIcons;
  const filteredIcons = icons.filter(icon => {
    const matchesSearch = icon.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || icon.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddWidget = (type: WidgetType, config: any = {}) => {
    const newWidget: Widget = {
      id: `widget-${Date.now()}`,
      type,
      x: 100,
      y: 100,
      width: type === 'clock' ? 200 : type === 'calendar' ? 300 : type === 'note' ? 250 : type === 'counter' ? 250 : type === 'system-info' ? 250 : type === 'title' ? 400 : 80,
      height: type === 'clock' ? 200 : type === 'calendar' ? 250 : type === 'note' ? 200 : type === 'counter' ? 150 : type === 'system-info' ? 150 : type === 'title' ? 100 : 80,
      config,
    };
    onWidgetAdd(newWidget);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Media Library</h2>

      <Tabs defaultValue="widgets">
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="widgets">Widgets</TabsTrigger>
          <TabsTrigger value="icons">Icons</TabsTrigger>
        </TabsList>

        <TabsContent value="widgets" className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {widgetTypes.map(({ type, icon: Icon, label }) => (
              <Card
                key={type}
                className="p-4 cursor-pointer hover:bg-accent/10 transition-colors"
                onClick={() => handleAddWidget(type)}
              >
                <div className="flex flex-col items-center gap-2">
                  <Icon size={32} className="text-primary" />
                  <span className="text-xs font-medium">{label}</span>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="icons" className="space-y-4">
          <Input
            placeholder="Search icons..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <ScrollArea className="h-12">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={selectedCategory === 'All' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('All')}
              >
                All
              </Button>
              {iconCategories.map((category) => (
                <Button
                  key={category}
                  size="sm"
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </ScrollArea>

          <ScrollArea className="h-[400px]">
            <div className="grid grid-cols-4 gap-2">
              {filteredIcons.map((icon) => {
                const IconComponent = (PhosphorIcons as any)[icon.url];
                return (
                  <Card
                    key={icon.id}
                    className="aspect-square p-2 cursor-pointer hover:bg-accent/10 transition-colors flex items-center justify-center"
                    onClick={() => handleAddWidget('icon', { icon: icon.url })}
                    title={icon.name}
                  >
                    {IconComponent && <IconComponent size={32} className="text-primary" />}
                  </Card>
                );
              })}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
