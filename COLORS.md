# Colors — arrivio-community

Source of truth: `src/index.css` (the `:root { … }` and `[data-theme="light"] { … }` blocks).

The dark theme is the default. Toggling between dark and light is handled by `src/context/ThemeContext.jsx`, which flips the `data-theme="light"` attribute on `<html>`.

Use the CSS variables directly in styles (e.g. `style={{ background: 'var(--bg-card)' }}`) — do not hardcode hex values in components.

## Brand accent

Yellow / gold. Same palette across dark and light, retuned for contrast.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--accent` | `#f1d45c` | `#b8860b` | Primary CTAs, badges, focus rings |
| `--accent-hover` | `#ffe580` | `#9a7209` | Hover state |
| `--accent-text` | `#000000` | `#ffffff` | Foreground on accent backgrounds |
| `--accent-strong` | `#ffe580` | `#9a7209` | Emphasized accent (active states) |
| `--accent-soft` | `rgba(241,212,92,0.10)` | `rgba(184,134,11,0.12)` | Tinted backgrounds (pills, soft surfaces) |
| `--accent-border` | `rgba(241,212,92,0.20)` | `rgba(184,134,11,0.24)` | Bordered accent surfaces |
| `--accent-glow` | `rgba(241,212,92,0.18)` | `rgba(184,134,11,0.18)` | Drop-shadow glow on accent buttons |

## Backgrounds

| Token | Dark | Light |
|---|---|---|
| `--bg-primary` | `#000000` | `#f5f5f0` |
| `--bg-surface` | `#000000` | `#ffffff` |
| `--bg-surface-alt` | `#000000` | `#f0f0eb` |
| `--bg-card` | `#18181b` | `#ffffff` |
| `--bg-card-hover` | `#222226` | `#f9f9f7` |
| `--bg-white-sec` | `#000000` | `#ffffff` |
| `--section-white` | `#000000` | `#ffffff` |
| `--section-gray` | `#000000` | `#f5f5f0` |
| `--navbar-bg` | `rgba(0,0,0,0.7)` | `rgba(245,245,240,0.85)` |

## Text

| Token | Dark | Light |
|---|---|---|
| `--text-primary` | `#ffffff` | `#0a0a0a` |
| `--text-secondary` | `#d1d5db` | `#374151` |
| `--text-muted` | `#9ca3af` | `#6b7280` |
| `--text-subtle` | `#6b7280` | `#9ca3af` |
| `--card-text` | `#ffffff` | `#0a0a0a` |

## Borders

| Token | Dark | Light |
|---|---|---|
| `--border` | `rgba(255,255,255,0.08)` | `rgba(0,0,0,0.08)` |
| `--border-strong` | `rgba(255,255,255,0.18)` | `rgba(0,0,0,0.15)` |

## Inputs

| Token | Dark | Light |
|---|---|---|
| `--input-bg` | `rgba(255,255,255,0.05)` | `rgba(0,0,0,0.04)` |
| `--input-border` | `rgba(255,255,255,0.1)` | `rgba(0,0,0,0.1)` |

## Misc

| Token | Dark | Light |
|---|---|---|
| `--shadow-color` | `rgba(0,0,0,0.5)` | `rgba(0,0,0,0.15)` |
| `--scrollbar-thumb` | `#333333` | `#cccccc` |
| `--stars-opacity` | `1` | `0` |

## Typography (always dark/light shared)

| Token | Value |
|---|---|
| `--font-heading` | `'Outfit', sans-serif` |
| `--font-body` | `'Work Sans', sans-serif` |
