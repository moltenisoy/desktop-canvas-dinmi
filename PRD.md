# Planning Guide

A dynamic, interactive canvas workspace that transforms a blank screen into a personalized productivity dashboard with customizable widgets, calendar events, smart notifications, and automation rules.

**Experience Qualities**: 
1. **Empowering** - Users feel in complete control of their digital workspace with granular customization options
2. **Fluid** - Seamless transitions and intuitive drag-and-drop interactions make the experience feel natural and responsive
3. **Intelligent** - Smart automation and contextual behaviors adapt the workspace to user needs without manual intervention

**Complexity Level**: Complex Application (advanced functionality, accounts)
  - This application requires sophisticated state management for widgets, calendar events, automation rules, extensive customization options, and a rich media library with 1000+ assets

## Essential Features

### Canvas Editor with Widget System
- **Functionality**: Drag-and-drop interface to place, resize, and customize widgets (notes, clocks, calendars, system info, counters, interactive icons) on an infinite canvas
- **Purpose**: Provides the core workspace customization that makes each user's dashboard unique and functional
- **Trigger**: User clicks "Edit Mode" toggle or accesses the main canvas view
- **Progression**: View canvas → Enter edit mode → Select widget from library → Drag to position → Resize/customize → Save layout → Exit edit mode
- **Success criteria**: Users can add 10+ different widget types, position them precisely, resize them, and have their layouts persist between sessions

### Calendar & Events System
- **Functionality**: Full calendar view (month/week/day) with event creation, categorization, color coding, and time-based triggers
- **Purpose**: Centralizes scheduling and enables time-based automation for the entire workspace
- **Trigger**: User clicks calendar widget or accesses calendar section in settings
- **Progression**: Open calendar → Select date → Create event → Set time/category/color → Configure notification → Save event → Event appears in calendar widget
- **Success criteria**: Users can create events with custom categories, view them in multiple calendar formats, and trigger notifications at specified times

### Advanced Notification System
- **Functionality**: Highly customizable notifications with full control over appearance (shape, size, color, font, position), animation (slide/fade/zoom/bounce), sound, and dismissal behavior (simple click, math problem, keyword entry)
- **Purpose**: Ensures users never miss important events while allowing them to match notifications to their personal style and urgency levels
- **Trigger**: Calendar event alarm time reached or manual test from notification designer
- **Progression**: Configure event → Set alarm → Design notification (shape/color/font/position/animation) → Add sound → Set dismissal method → Test notification → Save
- **Success criteria**: Notifications appear exactly as designed, animations play smoothly, sounds trigger correctly, and dismissal methods work (including interactive challenges)

### Automation Rules Engine
- **Functionality**: "If (Trigger), Then (Action)" rule system where triggers (time, date, session duration, widget interaction) execute actions (show/hide widgets, play animations, change content, run scripts)
- **Purpose**: Creates a dynamic workspace that adapts automatically to user context and schedule
- **Trigger**: User accesses "Automation" section in settings panel
- **Progression**: Click "New Rule" → Select trigger type (time/date/duration/interaction) → Configure trigger parameters → Select action type → Configure action target → Enable rule → Rule executes automatically
- **Success criteria**: Rules execute reliably based on triggers, multiple rules can run simultaneously, and users can easily enable/disable individual rules

### Media Library & Templates
- **Functionality**: Extensive built-in library with 1000+ icons (categorized), 100+ note/title templates, 200+ animations, 50+ backgrounds, and 30+ notification sounds, plus 50+ pre-designed canvas templates
- **Purpose**: Eliminates the need for users to source assets externally and provides instant design inspiration
- **Trigger**: User opens widget selector, notification designer, or template browser
- **Progression**: Browse library by category → Preview asset → Select asset → Apply to widget/notification → Customize colors/size → Save
- **Success criteria**: All asset categories are populated with high-quality items, search/filter works efficiently, and assets can be easily applied to any compatible element

## Edge Case Handling

- **Empty States** - First-time users see an onboarding overlay with quick-start templates and a guided tour
- **Performance with Many Widgets** - Canvas virtualization renders only visible widgets; animations pause when widgets are off-screen
- **Conflicting Automation Rules** - Rule priority system with visual warnings when rules might conflict; last-enabled rule takes precedence
- **Missing Notification Sounds** - Fallback to browser default sound with clear UI indication if custom sound fails to load
- **Long-Running Sessions** - Auto-save every 30 seconds; notification to refresh if session exceeds 12 hours to prevent memory leaks
- **Broken Widget State** - Each widget has a fallback render state; "Reset Widget" option in context menu
- **Calendar Sync Errors** - Local-first storage ensures all data persists; sync status indicator shows connection state

## Design Direction

The design should evoke a sense of professional power-user tools like Figma or Notion - clean, modern, and confidence-inspiring while remaining approachable. It should feel cutting-edge with smooth animations and glass-morphic surfaces, but not overwhelming. A rich interface serves the core purpose better here, as the app is inherently about customization and control, so the UI should showcase depth without feeling cluttered.

## Color Selection

**Triadic** (three equally spaced colors) - Using a sophisticated triadic scheme with purple (primary actions), teal (secondary/data), and amber (accents/warnings) to create a vibrant yet professional feel that distinguishes different functional areas.

- **Primary Color**: Deep Purple (oklch(0.55 0.18 290)) - Represents creativity and power-user capability; used for primary CTAs, selected states, and key navigation
- **Secondary Colors**: Teal (oklch(0.65 0.12 195)) for data visualization and informational elements; Slate Gray (oklch(0.40 0.02 260)) for backgrounds and supporting UI
- **Accent Color**: Vibrant Amber (oklch(0.75 0.15 75)) - Draws attention to notifications, warnings, and interactive hotspots
- **Foreground/Background Pairings**: 
  - Background (Dark Slate oklch(0.15 0.02 260)): White foreground (oklch(0.98 0 0)) - Ratio 13.5:1 ✓
  - Card (Elevated Slate oklch(0.20 0.02 260)): White foreground (oklch(0.98 0 0)) - Ratio 11.2:1 ✓
  - Primary (Deep Purple oklch(0.55 0.18 290)): White foreground (oklch(0.98 0 0)) - Ratio 6.8:1 ✓
  - Secondary (Teal oklch(0.65 0.12 195)): Dark foreground (oklch(0.15 0.02 260)) - Ratio 7.2:1 ✓
  - Accent (Vibrant Amber oklch(0.75 0.15 75)): Dark foreground (oklch(0.15 0.02 260)) - Ratio 8.1:1 ✓
  - Muted (Dim Slate oklch(0.30 0.02 260)): Light Gray foreground (oklch(0.75 0.02 260)) - Ratio 4.9:1 ✓

## Font Selection

Typography should feel modern and technical yet approachable - conveying precision without coldness, with excellent readability at all sizes since users will be reading notes, events, and widget content frequently.

- **Typographic Hierarchy**: 
  - H1 (Canvas Title/Widget Headers): Inter Bold / 24px / -0.02em letter spacing / 1.2 line height
  - H2 (Section Headers): Inter Semibold / 18px / -0.01em / 1.3 line height
  - H3 (Widget Titles): Inter Medium / 14px / normal / 1.4 line height
  - Body (Widget Content): Inter Regular / 13px / normal / 1.5 line height
  - Caption (Metadata/Timestamps): Inter Regular / 11px / normal / 1.4 line height
  - Monospace (System Info): JetBrains Mono / 12px / normal / 1.5 line height

## Animations

Animations should feel purposeful and precise like professional design tools - smooth 60fps transitions that provide spatial continuity and feedback without drawing excessive attention to themselves or delaying user actions.

- **Purposeful Meaning**: 
  - Widget drag operations use spring physics to provide satisfying tactile feedback
  - Panel transitions slide with slight parallax to maintain spatial awareness
  - Notification entrance animations match the urgency (gentle fade for low, bounce for high)
  - Hover states on interactive elements use subtle scale (1.02x) and shadow depth changes
  
- **Hierarchy of Movement**:
  - Critical: Notification animations (200-400ms, attention-grabbing)
  - High: Widget drag feedback and canvas interactions (100-200ms, immediate)
  - Medium: Panel/modal transitions (250-350ms, smooth)
  - Low: Hover states and micro-interactions (100-150ms, subtle)

## Component Selection

- **Components**: 
  - Dialog (for settings panel, event creation, notification designer)
  - Card (for widgets on canvas and template previews)
  - Calendar (for date selection in events)
  - Tabs (for organizing settings sections)
  - Select (for category/icon/sound selection)
  - Input (for event names, note content, rule parameters)
  - Button (with variant styling for primary/secondary/destructive actions)
  - Switch (for enabling/disabling edit mode, rules, animations)
  - Slider (for customizing notification size, animation speed)
  - Popover (for widget context menus, color pickers)
  - ScrollArea (for media library browsing)
  - Separator (for dividing settings sections)

- **Customizations**: 
  - Custom DraggableWidget component wrapping react-draggable
  - Custom Canvas component with zoom/pan controls
  - Custom NotificationDesigner with live preview
  - Custom RuleBuilder with visual trigger/action flow
  - Custom MediaLibrary with categorized grid and search

- **States**: 
  - Buttons: Default with subtle shadow, hover with scale and brightness increase, active with pressed shadow, disabled with reduced opacity
  - Widgets: Default with soft border, hover with highlight border (edit mode only), selected with accent border and corner handles, dragging with elevated shadow and reduced opacity
  - Inputs: Default with border, focus with ring and border color change, error with red border and shake animation, success with green border
  
- **Icon Selection**: 
  - @phosphor-icons/react for all UI controls
  - Plus (add widget), X (close/delete), GearSix (settings), CalendarBlank (calendar), Bell (notifications), Lightning (automation), MagicWand (templates), GridFour (canvas), Play/Pause (animations)
  
- **Spacing**: 
  - Canvas padding: p-6 (24px)
  - Widget internal padding: p-4 (16px)
  - Section gaps: gap-6 (24px)
  - Form element gaps: gap-4 (16px)
  - Tight groupings: gap-2 (8px)
  - Panel margins: m-4 (16px)
  
- **Mobile**: 
  - Canvas becomes vertically scrolling with widgets stacking
  - Settings panel becomes full-screen modal instead of sidebar
  - Widget editing switches to tap-to-select with floating toolbar
  - Media library uses single column with larger touch targets
  - Calendar switches to compact week view by default
  - Drag-and-drop replaced with tap-to-place for widgets
