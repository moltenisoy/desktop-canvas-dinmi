import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { AutomationRule } from '@/types';
import { Plus, Trash, Lightning } from '@phosphor-icons/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AutomationSectionProps {
  rules: AutomationRule[];
  onRuleAdd: (rule: AutomationRule) => void;
  onRuleToggle: (id: string) => void;
  onRuleDelete: (id: string) => void;
}

export function AutomationSection({ rules, onRuleAdd, onRuleToggle, onRuleDelete }: AutomationSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [triggerType, setTriggerType] = useState<'time' | 'date' | 'duration' | 'event-start'>('time');
  const [triggerValue, setTriggerValue] = useState('');
  const [actionType, setActionType] = useState<'show-widget' | 'hide-widget' | 'animate-widget' | 'change-content'>('show-widget');
  const [targetWidgetId, setTargetWidgetId] = useState('');

  const handleAdd = () => {
    if (!name || !triggerValue || !targetWidgetId) return;

    const newRule: AutomationRule = {
      id: `rule-${Date.now()}`,
      name,
      enabled: true,
      trigger: {
        type: triggerType,
        value: triggerValue,
      },
      action: {
        type: actionType,
        targetWidgetId,
      },
    };

    onRuleAdd(newRule);
    setName('');
    setTriggerValue('');
    setTargetWidgetId('');
    setIsOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Automation Rules</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus size={16} weight="bold" />
              Add Rule
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Automation Rule</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="rule-name">Rule Name</Label>
                <Input
                  id="rule-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Show work widgets during work hours"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="trigger-type">Trigger Type</Label>
                <Select value={triggerType} onValueChange={(v: any) => setTriggerType(v)}>
                  <SelectTrigger id="trigger-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="time">Time of Day</SelectItem>
                    <SelectItem value="date">Specific Date</SelectItem>
                    <SelectItem value="duration">Session Duration</SelectItem>
                    <SelectItem value="event-start">Event Start</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="trigger-value">Trigger Value</Label>
                <Input
                  id="trigger-value"
                  value={triggerValue}
                  onChange={(e) => setTriggerValue(e.target.value)}
                  placeholder="09:00"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="action-type">Action Type</Label>
                <Select value={actionType} onValueChange={(v: any) => setActionType(v)}>
                  <SelectTrigger id="action-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="show-widget">Show Widget</SelectItem>
                    <SelectItem value="hide-widget">Hide Widget</SelectItem>
                    <SelectItem value="animate-widget">Animate Widget</SelectItem>
                    <SelectItem value="change-content">Change Content</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="target-widget">Target Widget ID</Label>
                <Input
                  id="target-widget"
                  value={targetWidgetId}
                  onChange={(e) => setTargetWidgetId(e.target.value)}
                  placeholder="widget-1"
                />
              </div>

              <Button onClick={handleAdd} className="w-full">
                Create Rule
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-2">
        {rules.length === 0 ? (
          <Card className="p-8 text-center">
            <Lightning size={32} className="mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No automation rules yet. Create your first rule!</p>
          </Card>
        ) : (
          rules.map((rule) => (
            <Card key={rule.id} className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Switch
                      checked={rule.enabled}
                      onCheckedChange={() => onRuleToggle(rule.id)}
                    />
                    <h3 className="font-medium">{rule.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    When {rule.trigger.type} = {rule.trigger.value}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Then {rule.action.type} on {rule.action.targetWidgetId}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRuleDelete(rule.id)}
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
