import { MediaAsset } from '@/types';
import * as PhosphorIcons from '@phosphor-icons/react';

export const iconCategories = [
  'Productivity',
  'Social',
  'Development',
  'Design',
  'Weather',
  'General',
  'Finance',
  'Health',
  'Entertainment',
  'Education'
];

export const generateIconLibrary = (): MediaAsset[] => {
  const iconMap = [
    { name: 'Calendar', category: 'Productivity', icon: 'CalendarBlank' },
    { name: 'Clock', category: 'Productivity', icon: 'Clock' },
    { name: 'Note', category: 'Productivity', icon: 'Note' },
    { name: 'CheckCircle', category: 'Productivity', icon: 'CheckCircle' },
    { name: 'List', category: 'Productivity', icon: 'ListBullets' },
    { name: 'Folder', category: 'Productivity', icon: 'Folder' },
    { name: 'File', category: 'Productivity', icon: 'File' },
    { name: 'Archive', category: 'Productivity', icon: 'Archive' },
    { name: 'Bell', category: 'Productivity', icon: 'Bell' },
    { name: 'Target', category: 'Productivity', icon: 'Target' },
    
    { name: 'Twitter', category: 'Social', icon: 'TwitterLogo' },
    { name: 'Facebook', category: 'Social', icon: 'FacebookLogo' },
    { name: 'Instagram', category: 'Social', icon: 'InstagramLogo' },
    { name: 'LinkedIn', category: 'Social', icon: 'LinkedinLogo' },
    { name: 'Youtube', category: 'Social', icon: 'YoutubeLogo' },
    { name: 'Chat', category: 'Social', icon: 'Chat' },
    { name: 'User', category: 'Social', icon: 'User' },
    { name: 'Users', category: 'Social', icon: 'Users' },
    { name: 'Heart', category: 'Social', icon: 'Heart' },
    { name: 'Share', category: 'Social', icon: 'ShareNetwork' },
    
    { name: 'Code', category: 'Development', icon: 'Code' },
    { name: 'Terminal', category: 'Development', icon: 'Terminal' },
    { name: 'Bug', category: 'Development', icon: 'Bug' },
    { name: 'Git', category: 'Development', icon: 'GitBranch' },
    { name: 'Database', category: 'Development', icon: 'Database' },
    { name: 'Server', category: 'Development', icon: 'HardDrives' },
    { name: 'Cloud', category: 'Development', icon: 'Cloud' },
    { name: 'Package', category: 'Development', icon: 'Package' },
    { name: 'Brackets', category: 'Development', icon: 'Brackets' },
    { name: 'Function', category: 'Development', icon: 'Function' },
    
    { name: 'Pen', category: 'Design', icon: 'PenNib' },
    { name: 'Palette', category: 'Design', icon: 'Palette' },
    { name: 'Image', category: 'Design', icon: 'Image' },
    { name: 'Brush', category: 'Design', icon: 'PaintBrush' },
    { name: 'Eyedropper', category: 'Design', icon: 'Eyedropper' },
    { name: 'Shapes', category: 'Design', icon: 'Shapes' },
    { name: 'Selection', category: 'Design', icon: 'Selection' },
    { name: 'Layers', category: 'Design', icon: 'Stack' },
    { name: 'Magic', category: 'Design', icon: 'MagicWand' },
    { name: 'Crop', category: 'Design', icon: 'Crop' },
    
    { name: 'Sun', category: 'Weather', icon: 'Sun' },
    { name: 'Moon', category: 'Weather', icon: 'Moon' },
    { name: 'Cloud', category: 'Weather', icon: 'CloudRain' },
    { name: 'Lightning', category: 'Weather', icon: 'Lightning' },
    { name: 'Snow', category: 'Weather', icon: 'Snowflake' },
    { name: 'Wind', category: 'Weather', icon: 'Wind' },
    { name: 'Thermometer', category: 'Weather', icon: 'Thermometer' },
    { name: 'Drop', category: 'Weather', icon: 'Drop' },
    { name: 'Umbrella', category: 'Weather', icon: 'Umbrella' },
    { name: 'Rainbow', category: 'Weather', icon: 'Rainbow' },
    
    { name: 'Home', category: 'General', icon: 'House' },
    { name: 'Star', category: 'General', icon: 'Star' },
    { name: 'Fire', category: 'General', icon: 'Fire' },
    { name: 'Lightbulb', category: 'General', icon: 'Lightbulb' },
    { name: 'Rocket', category: 'General', icon: 'Rocket' },
    { name: 'Trophy', category: 'General', icon: 'Trophy' },
    { name: 'Gift', category: 'General', icon: 'Gift' },
    { name: 'Flag', category: 'General', icon: 'Flag' },
    { name: 'Bookmark', category: 'General', icon: 'Bookmark' },
    { name: 'Tag', category: 'General', icon: 'Tag' },
    
    { name: 'Money', category: 'Finance', icon: 'CurrencyDollar' },
    { name: 'Chart', category: 'Finance', icon: 'ChartLine' },
    { name: 'Wallet', category: 'Finance', icon: 'Wallet' },
    { name: 'CreditCard', category: 'Finance', icon: 'CreditCard' },
    { name: 'Bank', category: 'Finance', icon: 'Bank' },
    { name: 'Coin', category: 'Finance', icon: 'Coin' },
    { name: 'TrendUp', category: 'Finance', icon: 'TrendUp' },
    { name: 'TrendDown', category: 'Finance', icon: 'TrendDown' },
    { name: 'Receipt', category: 'Finance', icon: 'Receipt' },
    { name: 'Calculator', category: 'Finance', icon: 'Calculator' },
    
    { name: 'Heartbeat', category: 'Health', icon: 'Heartbeat' },
    { name: 'Activity', category: 'Health', icon: 'Activity' },
    { name: 'FirstAid', category: 'Health', icon: 'FirstAid' },
    { name: 'Pill', category: 'Health', icon: 'Pill' },
    { name: 'Syringe', category: 'Health', icon: 'Syringe' },
    { name: 'Bandaids', category: 'Health', icon: 'Bandaids' },
    { name: 'Apple', category: 'Health', icon: 'AppleLogo' },
    { name: 'Bicycle', category: 'Health', icon: 'Bicycle' },
    { name: 'Bed', category: 'Health', icon: 'Bed' },
    { name: 'Yoga', category: 'Health', icon: 'Person' },
    
    { name: 'Music', category: 'Entertainment', icon: 'MusicNote' },
    { name: 'Film', category: 'Entertainment', icon: 'FilmStrip' },
    { name: 'Gamepad', category: 'Entertainment', icon: 'GameController' },
    { name: 'Microphone', category: 'Entertainment', icon: 'Microphone' },
    { name: 'Camera', category: 'Entertainment', icon: 'Camera' },
    { name: 'Popcorn', category: 'Entertainment', icon: 'Popcorn' },
    { name: 'Television', category: 'Entertainment', icon: 'Television' },
    { name: 'Radio', category: 'Entertainment', icon: 'Radio' },
    { name: 'Headphones', category: 'Entertainment', icon: 'Headphones' },
    { name: 'Guitar', category: 'Entertainment', icon: 'GuitarString' },
    
    { name: 'Book', category: 'Education', icon: 'Book' },
    { name: 'GraduationCap', category: 'Education', icon: 'GraduationCap' },
    { name: 'Student', category: 'Education', icon: 'Student' },
    { name: 'Backpack', category: 'Education', icon: 'Backpack' },
    { name: 'Certificate', category: 'Education', icon: 'Certificate' },
    { name: 'Exam', category: 'Education', icon: 'Exam' },
    { name: 'Pencil', category: 'Education', icon: 'Pencil' },
    { name: 'Notebook', category: 'Education', icon: 'Notebook' },
    { name: 'Atom', category: 'Education', icon: 'Atom' },
    { name: 'Flask', category: 'Education', icon: 'Flask' },
  ];

  return iconMap.map((item, idx) => ({
    id: `icon-${idx}`,
    type: 'icon',
    category: item.category,
    name: item.name,
    url: item.icon,
    tags: [item.category.toLowerCase(), item.name.toLowerCase()]
  }));
};

export const noteTemplates: MediaAsset[] = [
  { id: 'note-1', type: 'note-template', category: 'Classic', name: 'Post-it Yellow', url: 'postit-yellow', tags: ['yellow', 'sticky'] },
  { id: 'note-2', type: 'note-template', category: 'Classic', name: 'Post-it Pink', url: 'postit-pink', tags: ['pink', 'sticky'] },
  { id: 'note-3', type: 'note-template', category: 'Classic', name: 'Post-it Blue', url: 'postit-blue', tags: ['blue', 'sticky'] },
  { id: 'note-4', type: 'note-template', category: 'Modern', name: 'Glass Card', url: 'glass-card', tags: ['glass', 'modern'] },
  { id: 'note-5', type: 'note-template', category: 'Modern', name: 'Dark Panel', url: 'dark-panel', tags: ['dark', 'panel'] },
  { id: 'note-6', type: 'note-template', category: 'Classic', name: 'Lined Paper', url: 'lined-paper', tags: ['paper', 'lines'] },
  { id: 'note-7', type: 'note-template', category: 'Modern', name: 'Gradient Card', url: 'gradient-card', tags: ['gradient', 'colorful'] },
  { id: 'note-8', type: 'note-template', category: 'Classic', name: 'Cork Board', url: 'cork-board', tags: ['cork', 'bulletin'] },
];

export const soundLibrary: MediaAsset[] = [
  { id: 'sound-1', type: 'sound', category: 'Subtle', name: 'Soft Chime', url: 'chime', tags: ['soft', 'gentle'] },
  { id: 'sound-2', type: 'sound', category: 'Subtle', name: 'Drop', url: 'drop', tags: ['water', 'subtle'] },
  { id: 'sound-3', type: 'sound', category: 'Subtle', name: 'Blip', url: 'blip', tags: ['digital', 'short'] },
  { id: 'sound-4', type: 'sound', category: 'Urgent', name: 'Alert Bell', url: 'bell', tags: ['urgent', 'alarm'] },
  { id: 'sound-5', type: 'sound', category: 'Urgent', name: 'Warning', url: 'warning', tags: ['urgent', 'alert'] },
  { id: 'sound-6', type: 'sound', category: 'Digital', name: 'UI Beep', url: 'beep', tags: ['digital', 'ui'] },
  { id: 'sound-7', type: 'sound', category: 'Digital', name: 'Success', url: 'success', tags: ['digital', 'positive'] },
  { id: 'sound-8', type: 'sound', category: 'Natural', name: 'Bird Chirp', url: 'bird', tags: ['natural', 'gentle'] },
];

export const backgrounds: MediaAsset[] = [
  { id: 'bg-1', type: 'background', category: 'Gradient', name: 'Purple Haze', url: 'purple-gradient', tags: ['purple', 'gradient'] },
  { id: 'bg-2', type: 'background', category: 'Gradient', name: 'Ocean Blue', url: 'blue-gradient', tags: ['blue', 'gradient'] },
  { id: 'bg-3', type: 'background', category: 'Gradient', name: 'Sunset', url: 'sunset-gradient', tags: ['orange', 'gradient'] },
  { id: 'bg-4', type: 'background', category: 'Texture', name: 'Paper Texture', url: 'paper-texture', tags: ['paper', 'subtle'] },
  { id: 'bg-5', type: 'background', category: 'Texture', name: 'Grid Pattern', url: 'grid-pattern', tags: ['grid', 'technical'] },
  { id: 'bg-6', type: 'background', category: 'Solid', name: 'Dark Slate', url: 'dark-slate', tags: ['dark', 'solid'] },
];

export const getAllIcons = generateIconLibrary();
export const allSounds = soundLibrary;
export const allBackgrounds = backgrounds;
export const allNoteTemplates = noteTemplates;
