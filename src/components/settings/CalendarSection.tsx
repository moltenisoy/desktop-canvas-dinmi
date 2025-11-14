import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CalendarEvent } from '@/types';
import { Plus, Trash, Bell } from '@phosphor-icons/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface CalendarSectionProps {
  events: CalendarEvent[];
  onEventAdd: (event: CalendarEvent) => void;
  onEventDelete: (id: string) => void;
}

const categories = [
  { value: 'work', label: 'Work', color: 'oklch(0.55 0.18 290)' },
  { value: 'personal', label: 'Personal', color: 'oklch(0.65 0.12 195)' },
  { value: 'urgent', label: 'Urgent', color: 'oklch(0.75 0.15 75)' },
  { value: 'health', label: 'Health', color: 'oklch(0.6 0.15 150)' },
];

export function CalendarSection({ events, onEventAdd, onEventDelete }: CalendarSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('work');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleAdd = () => {
    if (!name || !startDate) return;

    const selectedCategory = categories.find(c => c.value === category) || categories[0];
    
    const newEvent: CalendarEvent = {
      id: `event-${Date.now()}`,
      name,
      category: selectedCategory.label,
      color: selectedCategory.color,
      startDate,
      endDate: endDate || startDate,
    };

    onEventAdd(newEvent);
    setName('');
    setStartDate('');
    setEndDate('');
    setIsOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Calendar Events</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus size={16} weight="bold" />
              Add Event
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Event</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="event-name">Event Name</Label>
                <Input
                  id="event-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Team Meeting"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="start-date">Start Date & Time</Label>
                <Input
                  id="start-date"
                  type="datetime-local"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="end-date">End Date & Time</Label>
                <Input
                  id="end-date"
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>

              <Button onClick={handleAdd} className="w-full">
                Create Event
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-2">
        {events.length === 0 ? (
          <Card className="p-8 text-center">
            <Bell size={32} className="mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No events yet. Create your first event!</p>
          </Card>
        ) : (
          events.map((event) => (
            <Card key={event.id} className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: event.color }}
                    />
                    <h3 className="font-medium">{event.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground">{event.category}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(event.startDate).toLocaleString()}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEventDelete(event.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash size={16} />
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
