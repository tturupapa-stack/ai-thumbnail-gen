# ThumbAI Component Specifications

## Core Components

### 1. Title Input Panel

**Purpose:** Main input for thumbnail title/text

```tsx
<div className="space-y-4">
  <label className="block text-sm font-semibold mb-2 text-text-primary">
    Thumbnail Title
  </label>
  <textarea
    placeholder="How to Build a Startup in 30 Days"
    rows={3}
    className="w-full border-2 border-border focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/20 rounded-xl px-4 py-3 text-lg bg-bg-primary transition-all resize-none"
  />
  <div className="flex items-center justify-between text-sm">
    <button className="text-brand-primary hover:underline font-medium flex items-center gap-1">
      ✨ AI Enhance
    </button>
    <span className="text-text-muted">42 / 100 characters</span>
  </div>
</div>
```

**Features:**
- Character counter
- AI enhance button
- Auto-resize textarea
- Focus state with colored ring

---

### 2. Style Preset Grid

**Purpose:** Choose from 6 predefined thumbnail styles

```tsx
<div className="grid grid-cols-2 md:grid-cols-3 gap-4">
  {presets.map((preset) => (
    <button
      key={preset.id}
      className={`group relative border-2 rounded-xl p-3 transition-all hover:scale-105 ${
        selected === preset.id
          ? 'border-brand-primary shadow-colored'
          : 'border-border hover:border-brand-secondary'
      }`}
    >
      {/* Preview */}
      <div className={`aspect-video rounded-lg mb-2 ${preset.bgClass}`}>
        <div className="flex items-center justify-center h-full text-white font-bold">
          Sample
        </div>
      </div>
      
      {/* Label */}
      <div className="text-sm font-semibold text-center">{preset.name}</div>
      
      {/* Selected indicator */}
      {selected === preset.id && (
        <div className="absolute top-2 right-2 w-6 h-6 bg-brand-primary rounded-full flex items-center justify-center">
          <CheckIcon className="w-4 h-4 text-white" />
        </div>
      )}
    </button>
  ))}
</div>
```

**Preset Styles:**
1. Minimal (white + bold text)
2. Gradient (pink-purple)
3. Dark (black + neon)
4. Tech (code aesthetic)
5. News (newsletter style)
6. Pastel (soft colors)

---

### 3. Live Preview Panel

**Purpose:** Real-time thumbnail preview

```tsx
<div className="sticky top-6">
  <div className="bg-bg-secondary rounded-2xl p-6 shadow-xl">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold text-lg">Preview</h3>
      <div className="flex gap-2">
        <button className="px-3 py-1 text-xs border border-border rounded-lg hover:border-brand-primary transition-colors">
          1200×630
        </button>
        <button className="px-3 py-1 text-xs border border-border rounded-lg hover:border-brand-primary transition-colors">
          1280×720
        </button>
      </div>
    </div>
    
    {/* Preview Frame */}
    <div className="aspect-video bg-bg-tertiary rounded-xl shadow-2xl overflow-hidden border-4 border-border">
      <img 
        src={previewUrl} 
        alt="Thumbnail preview"
        className="w-full h-full object-cover"
      />
    </div>
    
    {/* Download Button */}
    <button className="w-full mt-4 bg-gradient-primary text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-colored transition-all hover:scale-102">
      📥 Download Thumbnail
    </button>
  </div>
</div>
```

**Features:**
- Size toggle (OG vs YouTube)
- Live update on input change
- Download with one click
- Sticky positioning on desktop

---

### 4. Color Customizer

**Purpose:** Fine-tune background and text colors

```tsx
<div className="space-y-4 p-4 bg-bg-secondary rounded-xl">
  <h4 className="font-semibold mb-3">Customize Colors</h4>
  
  <div className="grid grid-cols-2 gap-4">
    {/* Background Color */}
    <div>
      <label className="block text-sm font-medium mb-2">Background</label>
      <div className="flex gap-2">
        <input
          type="color"
          value={bgColor}
          className="w-12 h-12 rounded-lg cursor-pointer border-2 border-border"
        />
        <input
          type="text"
          value={bgColor}
          className="flex-1 border border-border rounded-lg px-3 py-2 text-sm font-mono"
        />
      </div>
    </div>
    
    {/* Text Color */}
    <div>
      <label className="block text-sm font-medium mb-2">Text</label>
      <div className="flex gap-2">
        <input
          type="color"
          value={textColor}
          className="w-12 h-12 rounded-lg cursor-pointer border-2 border-border"
        />
        <input
          type="text"
          value={textColor}
          className="flex-1 border border-border rounded-lg px-3 py-2 text-sm font-mono"
        />
      </div>
    </div>
  </div>
  
  {/* Quick Palettes */}
  <div>
    <label className="block text-sm font-medium mb-2">Quick Palettes</label>
    <div className="flex gap-2">
      <button className="w-10 h-10 rounded-lg bg-gradient-primary border-2 border-transparent hover:border-white transition-all"></button>
      <button className="w-10 h-10 rounded-lg bg-gradient-secondary border-2 border-transparent hover:border-white transition-all"></button>
      <button className="w-10 h-10 rounded-lg bg-gradient-accent border-2 border-transparent hover:border-white transition-all"></button>
      <button className="w-10 h-10 rounded-lg bg-black border-2 border-transparent hover:border-white transition-all"></button>
    </div>
  </div>
</div>
```

---

### 5. Font Size Slider

**Purpose:** Adjust text size visually

```tsx
<div className="space-y-3">
  <div className="flex items-center justify-between">
    <label className="text-sm font-semibold">Font Size</label>
    <span className="text-xs text-text-muted bg-bg-tertiary px-2 py-1 rounded">{fontSize}px</span>
  </div>
  
  <input
    type="range"
    min="40"
    max="120"
    value={fontSize}
    onChange={(e) => setFontSize(e.target.value)}
    className="w-full h-2 bg-bg-tertiary rounded-lg appearance-none cursor-pointer accent-brand-primary"
  />
  
  <div className="flex justify-between text-xs text-text-muted">
    <span>Small</span>
    <span>Large</span>
  </div>
</div>
```

**Style the range input:**
```css
input[type="range"]::-webkit-slider-thumb {
  appearance: none;
  width: 20px;
  height: 20px;
  background: rgb(var(--brand-primary));
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}
```

---

### 6. Usage Limit Badge (Pro Upsell)

**Purpose:** Show remaining free generations + upgrade CTA

```tsx
<div className="flex items-center justify-between p-4 bg-gradient-primary rounded-xl text-white">
  <div>
    <div className="text-sm font-medium opacity-90">Daily Limit</div>
    <div className="text-2xl font-bold">2 / 5 used</div>
  </div>
  <button className="bg-white text-brand-primary px-4 py-2 rounded-lg font-semibold hover:scale-105 transition-transform">
    Go Pro
  </button>
</div>
```

**Pro Badge:**
```tsx
<div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-primary rounded-full text-white text-sm font-semibold shadow-colored">
  ⚡ Pro
</div>
```

---

### 7. AI Enhance Button

**Purpose:** GPT improves the title for more impact

```tsx
<button
  disabled={loading}
  className="flex items-center gap-2 px-4 py-2 bg-gradient-secondary text-white rounded-lg font-medium hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
>
  {loading ? (
    <>
      <SpinnerIcon className="w-4 h-4 animate-spin" />
      Enhancing...
    </>
  ) : (
    <>
      ✨ AI Enhance
    </>
  )}
</button>
```

**Before/After Preview:**
```tsx
<div className="space-y-2 p-3 bg-bg-secondary rounded-lg">
  <div className="text-xs text-text-muted">Before:</div>
  <div className="text-sm line-through opacity-60">{originalTitle}</div>
  <div className="text-xs text-text-muted">After:</div>
  <div className="text-sm font-semibold text-brand-primary">{enhancedTitle}</div>
</div>
```

---

### 8. Download Options Popover

**Purpose:** Choose size before downloading

```tsx
<div className="absolute bottom-full mb-2 bg-bg-primary border border-border rounded-xl shadow-xl p-3 min-w-[200px]">
  <div className="text-xs font-semibold mb-2 text-text-muted">Select Size</div>
  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-bg-secondary transition-colors">
    <div className="font-medium">OG Image</div>
    <div className="text-xs text-text-muted">1200 × 630 px</div>
  </button>
  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-bg-secondary transition-colors">
    <div className="font-medium">YouTube</div>
    <div className="text-xs text-text-muted">1280 × 720 px</div>
  </button>
  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-bg-secondary transition-colors">
    <div className="font-medium">Instagram</div>
    <div className="text-xs text-text-muted">1080 × 1080 px</div>
  </button>
</div>
```

---

## Layout Components

### Hero Section

```tsx
<section className="relative overflow-hidden py-20 px-6">
  {/* Animated gradient background */}
  <div className="absolute inset-0 bg-gradient-primary animate-gradient opacity-10 -z-10"></div>
  
  <div className="max-w-4xl mx-auto text-center">
    <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-gradient">
      Create Stunning Thumbnails in Seconds
    </h1>
    <p className="text-xl text-text-secondary mb-8">
      AI-powered thumbnail generator for YouTube, blogs, and social media
    </p>
  </div>
</section>
```

### Dual-Panel Layout

```tsx
<div className="grid lg:grid-cols-5 gap-8 max-w-7xl mx-auto px-6">
  {/* Left: Controls (40%) */}
  <div className="lg:col-span-2 space-y-6">
    {/* Title Input, Style Selector, etc. */}
  </div>
  
  {/* Right: Preview (60%) */}
  <div className="lg:col-span-3">
    {/* Live Preview Panel */}
  </div>
</div>
```

## Shadcn/ui Components to Use

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add slider
npx shadcn-ui@latest add card
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add popover
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add separator
```

Customize with gradients and vibrant colors from `tokens.css`.
