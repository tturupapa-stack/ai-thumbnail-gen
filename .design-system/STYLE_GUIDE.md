# ThumbAI Design System - Style Guide

## Brand Identity

**Personality:** Creative, Vibrant, Energetic, Playful  
**Tone:** Bold, Eye-catching, Inspiring  
**Target:** Content creators, YouTubers, designers

## Color Philosophy

ThumbAI embraces **bold gradients** and **vibrant colors** to reflect the creative nature of thumbnail design.

### Primary Palette
- **Pink (`--brand-primary`):** Primary actions, hero elements
- **Purple (`--brand-secondary`):** Secondary elements, accents
- **Orange (`--brand-accent`):** Highlights, energy pops

### Gradients (Signature Feature)
Use gradients liberally — they're core to the brand identity:

1. **Primary Gradient (Pink → Purple):** Hero sections, CTA buttons
2. **Secondary Gradient (Blue → Purple):** Cards, backgrounds
3. **Accent Gradient (Orange → Red):** Highlights, badges

### Semantic Colors
- ✅ **Success (Green):** Download success, saved states
- ⚠️ **Warning (Orange):** Usage warnings
- ❌ **Error (Red):** Error states
- ℹ️ **Info (Blue):** Tips, tutorials

### Color Contrast
All text-on-color combinations meet **WCAG AA** standards. Gradient backgrounds use white or very dark text for maximum contrast.

## Typography

### Font Family
- **Display:** Inter (or system sans) for headings
- **Body:** System font stack for readability
- **Mono:** For code/technical elements

### Scale
- **5xl (48px):** Hero headline (mobile: 3xl)
- **4xl (40px):** Page titles
- **3xl (32px):** Section headings
- **2xl (24px):** Card titles
- **xl (20px):** Subheadings
- **lg (18px):** Emphasized body text
- **base (16px):** Body text (default)
- **sm (14px):** Helper text
- **xs (12px):** Labels, footnotes

### Font Weight
- **400:** Regular body text
- **500:** Medium (subtle emphasis)
- **600:** Semibold (headings, labels)
- **700:** Bold (strong emphasis)
- **800:** Extrabold (hero text)

### Gradient Text
Use `.text-gradient` class for eye-catching headings:

```tsx
<h1 className="text-5xl font-extrabold text-gradient">
  Create Stunning Thumbnails
</h1>
```

## Spacing

Use generous spacing for a "breathing" layout:
- **Hero sections:** 16-20 (vertical padding)
- **Section spacing:** 12-16
- **Card padding:** 6-8
- **Element spacing:** 4-6

## Visual Effects

### Glass Morphism
For modern, floating UI elements:

```tsx
<div className="glass rounded-2xl p-6 shadow-xl">
  {/* Content */}
</div>
```

### Colored Shadows
Use `shadow-colored` for pink-tinted glow effects on primary elements.

### Gradients
- **Buttons:** Gradient backgrounds on hover
- **Backgrounds:** Subtle animated gradients
- **Text:** Gradient text for headings

## Components

### Gradient Button (Primary)
```tsx
<button className="bg-gradient-primary hover:opacity-90 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-colored transition-all">
  Generate Thumbnail
</button>
```

### Style Preset Card
```tsx
<div className="group cursor-pointer border-2 border-border hover:border-brand-primary rounded-xl p-4 transition-all hover:shadow-lg">
  <div className="aspect-video bg-gradient-secondary rounded-lg mb-3"></div>
  <h3 className="font-semibold">Gradient Style</h3>
</div>
```

### Preview Frame
```tsx
<div className="aspect-video bg-bg-tertiary rounded-2xl shadow-2xl overflow-hidden border-4 border-border">
  <img src="/preview.png" alt="Preview" className="w-full h-full object-cover" />
</div>
```

## Dark Mode

- Dark mode is **default** for creative apps
- Use darker backgrounds to make colors pop
- Glass morphism works beautifully in dark mode
- Increase shadow intensity in dark mode

## Accessibility

- Gradients must have sufficient text contrast (use white/black text)
- All interactive areas: minimum 44x44px
- Focus indicators: bright pink ring (brand-primary)
- Alt text for all generated thumbnails
- Keyboard shortcuts for power users

## Animation

ThumbAI uses **bold, playful animations**:

- **Micro-interactions:** 150-250ms
- **Page transitions:** 400ms with bounce easing
- **Gradient animations:** Slow (4s) for ambient backgrounds
- **Hover effects:** Scale transforms (scale-105)

### Example Animations

```tsx
// Bounce on hover
<button className="transition-all hover:scale-105 active:scale-95">

// Gradient shift background
<div className="bg-gradient-primary animate-gradient">

// Fade in
<div className="animate-in fade-in duration-500">
```

## Layout

### Dual-Panel Layout (Desktop)
```
┌─────────────┬──────────────────┐
│             │                  │
│  Controls   │   Preview        │
│  Panel      │   (live update)  │
│  (40%)      │   (60%)          │
│             │                  │
└─────────────┴──────────────────┘
```

### Mobile Layout
Stack vertically: Preview → Controls

### Max Width
- Container: 1440px (wider for visual content)
- Form elements: 600px

## Integration

Add this to your `app/layout.tsx`:

```tsx
import './.design-system/tokens.css'

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className="dark"> {/* dark mode recommended */}
      <body className="bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  )
}
```

Add `antialiased` class for smoother text rendering.

## Do's and Don'ts

### ✅ Do
- Use gradients boldly and confidently
- Embrace vibrant colors and visual effects
- Add playful micro-animations
- Make the preview area the star
- Use glass morphism for floating panels

### ❌ Don't
- Use flat, boring grays (this is a visual tool!)
- Overdo animations (performance matters)
- Skimp on preview size (it's the main attraction)
- Use pure white backgrounds (too harsh)
- Forget mobile optimization

## Inspiration

Think: **Figma meets Canva** — professional but playful, powerful but approachable.
