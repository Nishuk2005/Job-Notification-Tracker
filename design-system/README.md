# KodNest Premium Build System

A calm, intentional design system for serious B2C products.

## Design Philosophy

- Calm, Intentional, Coherent, Confident
- No gradients, no glassmorphism, no neon colors, no animation noise
- Everything feels like one mind designed it

## Color System

Maximum 4 colors across the entire system:

- Background: `#F7F6F3` (off-white)
- Primary text: `#111111`
- Accent: `#8B0000` (deep red)
- Success: `#2D5016` (muted green)
- Warning: `#8B6914` (muted amber)

## Typography

- Headings: Crimson Pro (serif), large, confident, generous spacing
- Body: Inter (sans-serif), 16–18px, line-height 1.6–1.8
- Max width for text blocks: 720px
- No decorative fonts, no random sizes

## Spacing System

Consistent scale only:
- 8px
- 16px
- 24px
- 40px
- 64px

Never use random spacing like 13px, 27px, etc.

## Global Layout Structure

Every page follows:
1. Top Bar
2. Context Header
3. Primary Workspace (70%) + Secondary Panel (30%)
4. Proof Footer

### Top Bar
- Left: Project name
- Center: Progress indicator (Step X / Y)
- Right: Status badge

### Context Header
- Large serif headline
- 1-line subtext
- Clear purpose, no hype language

### Primary Workspace
- Main product interaction area
- Clean cards, predictable components

### Secondary Panel
- Step explanation (short)
- Copyable prompt box
- Action buttons

### Proof Footer
- Persistent bottom section
- Checklist: □ UI Built □ Logic Working □ Test Passed □ Deployed

## Component Rules

- Primary button: solid deep red
- Secondary button: outlined
- Same hover effect everywhere (opacity 0.85 or border change)
- Same border radius everywhere (4px)
- Inputs: clean borders, no heavy shadows, clear focus state
- Cards: subtle border, no drop shadows, balanced padding

## Interaction Rules

- Transitions: 150–200ms
- Timing: ease-in-out
- No bounce, no parallax

## Error & Empty States

- Errors: explain what went wrong + how to fix
- Never blame user
- Empty states: provide next action, never feel dead

## Files

- `tokens.css` - Design tokens and variables
- `base.css` - Base typography and element styles
- `components.css` - Component library
- `layout.css` - Global layout structure
- `index.html` - Reference implementation

## Usage

Import in order:
```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="base.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="layout.css">
```
