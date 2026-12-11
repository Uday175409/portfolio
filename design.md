# Design: Uday Chauhan Portfolio

The active design system. All pages share this visual world.

## System
- World: Warm Ivory & Deep Pine-Obsidian Editorial Studio
- Typography: Bricolage Grotesque (display), Manrope (body & UI), JetBrains Mono (figures & dates)
- Strategy: Warm daylight paper (`#F6F3EC`) with committed dark pine-obsidian contrast stages (`#111817`), deep emerald primary (`#0F5249`), warm terracotta secondary (`#B84722`), and saffron dark-surface accent (`#F2A65A`).

## Tokens
`src/styles/tokens.css` is the source of truth:
- `--color-paper`: `#F6F3EC` · `--color-paper-2`: `#FCFBF7` · `--color-paper-3`: `#EAE4D7`
- `--color-dark`: `#111817` · `--color-dark-2`: `#182321` · `--color-dark-ink`: `#F6F3EC` · `--color-dark-muted`: `#A8B5B2`
- `--color-ink`: `#161615` · `--color-ink-2`: `#3B3832` · `--color-muted`: `#57534A`
- `--color-accent`: `#0F5249` · `--color-accent-ink`: `#F6F3EC`
- `--color-warm`: `#B84722` · `--color-warm-ink`: `#FFFFFF` · `--color-saffron`: `#F2A65A`

## Motion
- Purposeful entrances (`editorial-rise` over `420ms` cubic-bezier `(0.16, 1, 0.3, 1)`), continuous pause-on-hover stack marquee, smooth hover lift on cards (`translateY(-4px)`), and `prefers-reduced-motion: reduce` fallback.
