export type WidgetType = 
  | 'note'
  | 'clock'
  | 'calendar'
  | 'counter'
  | 'system-info'
  | 'icon'
  | 'title';

export interface Widget {
  id: string;
  type: WidgetType;
  x: number;
  y: number;
  width: number;
  height: number;
  config: WidgetConfig;
}

export interface WidgetConfig {
  content?: string;
  color?: string;
  icon?: string;
  category?: string;
  eventId?: string;
  targetDate?: string;
  action?: WidgetAction;
}

export interface WidgetAction {
  type: 'launch-url' | 'toggle-widget' | 'custom';
  value: string;
}

export interface CalendarEvent {
  id: string;
  name: string;
  category: string;
  color: string;
  startDate: string;
  endDate: string;
  notification?: NotificationConfig;
}

export interface NotificationConfig {
  type: 'fullscreen' | 'toast' | 'sound' | 'toast-sound';
  shape?: 'rectangular' | 'rounded' | 'circular';
  size?: { width: number; height: number };
  color?: string;
  textColor?: string;
  font?: string;
  position?: NotificationPosition;
  animation?: 'slide' | 'fade' | 'zoom' | 'bounce';
  sound?: string;
  duration?: number;
  dismissal?: 'click' | 'math' | 'keyword';
  dismissalValue?: string;
}

export type NotificationPosition = 
  | 'top-left' | 'top-center' | 'top-right'
  | 'center-left' | 'center' | 'center-right'
  | 'bottom-left' | 'bottom-center' | 'bottom-right';

export interface AutomationRule {
  id: string;
  name: string;
  enabled: boolean;
  trigger: AutomationTrigger;
  action: AutomationAction;
}

export interface AutomationTrigger {
  type: 'time' | 'date' | 'duration' | 'event-start';
  value: string;
}

export interface AutomationAction {
  type: 'show-widget' | 'hide-widget' | 'animate-widget' | 'change-content';
  targetWidgetId: string;
  value?: string;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  thumbnail: string;
  widgets: Widget[];
}

export interface MediaAsset {
  id: string;
  type: 'icon' | 'animation' | 'sound' | 'background' | 'note-template';
  category: string;
  name: string;
  url: string;
  tags: string[];
}
