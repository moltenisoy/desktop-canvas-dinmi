import { Template } from '@/types';

export const templates: Template[] = [
  {
    id: 'template-1',
    name: 'Productivity Dashboard',
    category: 'Productivity',
    thumbnail: 'productivity',
    widgets: [
      {
        id: 'widget-1',
        type: 'clock',
        x: 50,
        y: 50,
        width: 200,
        height: 200,
        config: { color: 'primary' }
      },
      {
        id: 'widget-2',
        type: 'calendar',
        x: 300,
        y: 50,
        width: 300,
        height: 250,
        config: { color: 'secondary' }
      },
      {
        id: 'widget-3',
        type: 'note',
        x: 50,
        y: 300,
        width: 250,
        height: 200,
        config: { content: '# Daily Tasks\n- [ ] Review emails\n- [ ] Team meeting\n- [ ] Project update', color: 'accent' }
      },
    ]
  },
  {
    id: 'template-2',
    name: 'Minimal Focus',
    category: 'Minimalist',
    thumbnail: 'minimal',
    widgets: [
      {
        id: 'widget-4',
        type: 'clock',
        x: 400,
        y: 200,
        width: 300,
        height: 300,
        config: { color: 'primary' }
      },
      {
        id: 'widget-5',
        type: 'title',
        x: 350,
        y: 550,
        width: 400,
        height: 100,
        config: { content: 'Stay Focused', color: 'foreground' }
      },
    ]
  },
  {
        id: 'template-3',
    name: 'Study Corner',
    category: 'Education',
    thumbnail: 'study',
    widgets: [
      {
        id: 'widget-6',
        type: 'note',
        x: 50,
        y: 50,
        width: 300,
        height: 300,
        config: { content: '# Study Notes\nWrite your notes here...', color: 'secondary' }
      },
      {
        id: 'widget-7',
        type: 'counter',
        x: 400,
        y: 50,
        width: 250,
        height: 150,
        config: { content: 'Exam Day', targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), color: 'accent' }
      },
      {
        id: 'widget-8',
        type: 'calendar',
        x: 50,
        y: 400,
        width: 300,
        height: 250,
        config: { color: 'primary' }
      },
    ]
  },
  {
    id: 'template-4',
    name: 'Creative Workspace',
    category: 'Design',
    thumbnail: 'creative',
    widgets: [
      {
        id: 'widget-9',
        type: 'title',
        x: 100,
        y: 100,
        width: 400,
        height: 80,
        config: { content: 'Create. Design. Inspire.', color: 'accent' }
      },
      {
        id: 'widget-10',
        type: 'note',
        x: 100,
        y: 250,
        width: 300,
        height: 250,
        config: { content: '# Project Ideas\n- Logo redesign\n- Website mockup\n- Brand colors', color: 'primary' }
      },
      {
        id: 'widget-11',
        type: 'icon',
        x: 500,
        y: 250,
        width: 80,
        height: 80,
        config: { icon: 'Palette', color: 'secondary', action: { type: 'launch-url', value: 'https://colors.adobe.com' } }
      },
    ]
  },
  {
    id: 'template-5',
    name: 'Dev Dashboard',
    category: 'Development',
    thumbnail: 'dev',
    widgets: [
      {
        id: 'widget-12',
        type: 'system-info',
        x: 50,
        y: 50,
        width: 250,
        height: 150,
        config: { color: 'primary' }
      },
      {
        id: 'widget-13',
        type: 'note',
        x: 350,
        y: 50,
        width: 300,
        height: 200,
        config: { content: '```js\nconst project = {\n  name: "My App",\n  status: "in progress"\n};\n```', color: 'secondary' }
      },
      {
        id: 'widget-14',
        type: 'icon',
        x: 50,
        y: 250,
        width: 80,
        height: 80,
        config: { icon: 'Terminal', color: 'accent', action: { type: 'launch-url', value: 'https://github.com' } }
      },
    ]
  },
];
