# JRE Guest Preview Extension - Design Reference

## Tooltip Design

### Visual Appearance

```
┌─────────────────────────────────────┐
│  Guest Name                     ×   │  ← Close button (top right)
├─────────────────────────────────────┤
│                                     │
│  This is the guest's biography or  │  ← Guest bio (150-250 chars)
│  description extracted from         │    Gray text (#cbd5e1)
│  Wikipedia or video description.    │
│                                     │
├─────────────────────────────────────┤
│  • Key achievement or role          │  ← Achievement bullets
│  • Second achievement or affiliation │    Dark gray text (#94a3b8)
│  • Third achievement or occupation  │    Up to 3 items max
├─────────────────────────────────────┤
│ 🔥 VIRAL (847K/hr)                  │  ← Trending badge
│                                     │
└─────────────────────────────────────┘

Position: Fixed, above cursor, horizontally centered on video
Theme: YouTube dark (#212121 background, #ffffff text)
Width: 320px
Max Height: 300px (scrollable if needed)
```

### Color Palette

```
Background:    #212121  (YouTube dark gray)
Primary Text:  #ffffff  (White)
Secondary:     #f1f5f9  (Light gray for names)
Tertiary:      #cbd5e1  (Medium gray for bio)
Quaternary:    #94a3b8  (Dark gray for achievements)
Border:        #404040  (Slightly lighter dark gray)
```

### Trending Badge Colors

```
🔥 VIRAL   →  Background: #dc2626  (Red)
              Text: #ffffff        (White)
              Shows when: 100k+ views/hour

📈 TRENDING → Background: #ea580c  (Orange)
              Text: #ffffff        (White)
              Shows when: 50k-100k views/hour

Normal     →  Background: #3f3f46  (Gray)
              Text: #d4d4d8        (Light gray)
              Shows when: <50k views/hour
```

### Typography

```
Guest Name:        14px, Weight 600 (semi-bold)
Bio Text:          12px, Weight 400, Line-height 1.5
Achievements:      11px, Weight 400, Line-height 1.4
Badge Text:        11px, Weight 600, Uppercase, Letter-spacing 0.5px
Font Family:       System font stack (SF Pro, Segoe UI, Roboto)
```

### Spacing

```
Padding inside tooltip:    12px
Gap between sections:      8px
Border radius:             8px
Bullet left padding:       8px
Bullet left border:        2px solid #404040
Close button padding:      4px
```

### Animations

```
Entrance Animation:
  Duration: 0.2s
  Timing: ease-out
  From: opacity 0%, scale 95%, translateY -4px
  To: opacity 100%, scale 100%, translateY 0px

Exit Animation:
  No animation, instant unmount on hover leave
```

### Shadow

```
Box Shadow: 0 8px 32px rgba(0, 0, 0, 0.6)
Blur: 32px
Offset: 0 8px
Spread: none
Color: Black at 60% opacity
```

## Examples

### Example 1: Viral Video

```
┌──────────────────────────────────────────┐
│  Elon Musk                          ×    │
├──────────────────────────────────────────┤
│                                          │
│  Elon Reeve Musk FIng is a South        │
│  African-born entrepreneur and          │
│  businessman who founded X Corp (      │
│  formerly Twitter), and is CEO of       │
│                                          │
├──────────────────────────────────────────┤
│  • CEO of Tesla, SpaceX                 │
│  • Founder of Neuralink and The Boring  │
│  • Net worth ~200+ billion USD          │
├──────────────────────────────────────────┤
│ 🔥 VIRAL (2.3M/hr)                      │
│                                          │
└──────────────────────────────────────────┘
```

### Example 2: Trending Video

```
┌──────────────────────────────────────────┐
│  Tim Pool                           ×    │
├──────────────────────────────────────────┤
│                                          │
│  Political commentator and content      │
│  creator known for live streams and     │
│  commentary on current events.          │
│                                          │
├──────────────────────────────────────────┤
│  • Host of The Tim Pool Show            │
│  • Co-founder of Timcast                │
│  • Political commentator, 1.5M followers│
├──────────────────────────────────────────┤
│ 📈 TRENDING (687K/hr)                   │
│                                          │
└──────────────────────────────────────────┘
```

### Example 3: Normal Video

```
┌──────────────────────────────────────────┐
│  Dave Chappelle                     ×    │
├──────────────────────────────────────────┤
│                                          │
│  Stand-up comedian and television      │
│  personality. Known for comedy specials │
│  and commentary on social issues.       │
│                                          │
├──────────────────────────────────────────┤
│  • Grammy Award-winning comedian        │
│  • Emmy Award winner                    │
│  • Hosted Saturday Night Live            │
├──────────────────────────────────────────┤
│ Normal (42K/hr)                         │
│                                          │
└──────────────────────────────────────────┘
```

## Positioning Rules

### Horizontal Positioning
```
Ideal:    Centered on video cursor X position
Fallback: Keep 20px margin from screen edges
Formula:  Math.max(Math.min(x - 160, window.innerWidth - 340), 20)
```

### Vertical Positioning
```
Ideal:    Above cursor (y - 280) for 300px max height tooltip
Fallback: Keep 20px margin from top
Formula:  Math.max(y - 280, 20)
```

## Interaction States

### Hover State (tooltip visible)
```
- Tooltip appears above video
- Opacity: 1.0
- Visible: Yes
- Clickable: Close button only
```

### Hover Exit (mouse leaves video)
```
- Tooltip disappears
- No animation (instant)
- If tooltip has focus: remains visible until close button clicked
```

### Close Button Hover
```
- Button color changes from #94a3b8 → #d4d4d8
- Cursor: pointer
- Click: removes tooltip immediately
```

## Responsive Behavior

### Small Screens (<480px)
```
- Tooltip width: 280px (reduced from 320px)
- Adjust positioning formula
- Font sizes: 1px smaller across the board
```

### Medium Screens (480-1024px)
```
- Tooltip width: 320px (standard)
- Standard positioning
- Standard font sizes
```

### Large Screens (>1024px)
```
- Tooltip width: 320px (unchanged)
- Standard positioning
- Standard font sizes
```

## Accessibility

### Color Contrast
```
White on dark gray (#ffffff on #212121): ✓ WCAG AAA
Light gray on dark (#f1f5f9 on #212121): ✓ WCAG AA
Red on white (#dc2626 on #ffffff): ✓ WCAG AA
Orange on white (#ea580c on #ffffff): ✓ WCAG AA
```

### Focus States
```
Close button: Visible focus ring (2px outline)
Tooltip: Not focusable (hover-only)
```

### Screen Reader
```
Tooltip: Not announced (hover interaction only)
Close button: Announces "Close guest tooltip"
```

## Browser Support

### Rendering
```
✓ Chrome 88+  (Manifest V3 requirement)
✓ Edge 88+    (Chromium-based)
✓ Arc Browser (Chromium-based)
✓ Brave       (Chromium-based)
```

### CSS Features Used
```
✓ CSS Grid (for layout)
✓ Flexbox (for alignment)
✓ CSS Variables (none, hardcoded for simplicity)
✓ Gradients (none used)
✓ Animations (keyframe animation for entrance)
✓ Box-shadow (standard)
✓ Border-radius (standard)
```

## Dark Mode Only

This extension uses YouTube's native dark theme exclusively:
- No light mode support
- Optimized for dark background
- All colors tested on #212121 background
- Works with Chrome dark mode

## Performance Notes

### Rendering
- Tooltip rendered in separate React root (no style conflicts)
- Shadow DOM isolation not used (simpler implementation)
- CSS animations GPU-accelerated (smooth performance)

### Optimization
- Tooltip mounted/unmounted on each hover (memory efficient)
- No persistent DOM nodes created
- Smooth animations even with many tooltips

## Future Design Enhancements

Possible improvements (not currently implemented):
- Guest profile images
- Social media links
- Topic/category tags
- Episode timestamps
- Statistics (appearances, trending patterns)
- Guest rating system
- Search functionality

---

This design maintains consistency with YouTube's native dark theme while providing clear, readable guest information in a compact tooltip format.
