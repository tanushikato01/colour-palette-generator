![Paletta logo](images/paletta-logo.png)

# Paletta

**Readable palettes. Ready for code.**

Paletta helps designers and developers create colour palettes that are readable and ready to use in code.

🔗 **Live site:** https://tanushikato01.github.io/colour-palette-generator/

![Screenshot of Paletta](images/screenshot.png)

## Features

- Generate a random 5-colour palette (click the button or press Space)
- Lock colours you like, so they stay when you generate again
- Copy a single hex code with one click
- WCAG contrast score for every colour (AAA, AA or Fail)
- Text colour (black or white) chosen automatically for the best contrast
- Copy the whole palette as CSS variables
- Works on mobile

## Why I built it

As a designer, I wanted a fun and useful tool for finding interesting colour combinations for inspiration.
I also wanted a quick way to check how readable each colour is, and to copy the palette as CSS tokens, ready to hand off to developers.

## How the contrast score works

Paletta first calculates the luminance of each colour, which means how much light it gives.
Then it compares the background with the text to get a contrast ratio from 1 to 21. WCAG says 4.5 or more passes AA, and 7 or more passes AAA.

## Style guide

Paletta uses design tokens (CSS custom properties) for colours, spacing, font sizes and radius. All tokens live in `:root` at the top of `style.css`.

### Colours

| Token               | Value   | Used for                |
| ------------------- | ------- | ----------------------- |
| `--colour-charcoal` | #2b2c2f | Text, primary button    |
| `--colour-coral`    | #f88c83 | Button hover and active |
| `--colour-yellow`   | #f8be63 | Logo colour             |
| `--colour-mint`     | #a2cdc5 | Logo colour             |
| `--colour-purple`   | #9e79aa | Logo colour             |
| `--colour-teal`     | #7ab6be | Logo colour             |

### Spacing

| Token        | Value | Used for                                     |
| ------------ | ----- | -------------------------------------------- |
| `--space-xs` | 4px   | Copy icon padding                            |
| `--space-s`  | 8px   | Gap between icons and between buttons        |
| `--space-m`  | 20px  | Padding inside colour boxes                  |
| `--space-l`  | 24px  | Space above the buttons, button side padding |
| `--space-xl` | 28px  | Page edges, logo and tagline                 |

### Typography

**Font:** Nunito (Google Fonts), weights 400, 700 and 800

| Token                        | Value   | Used for           |
| ---------------------------- | ------- | ------------------ |
| `--font-size-tagline`        | 2.5rem  | Tagline on desktop |
| `--font-size-tagline-mobile` | 1.75rem | Tagline on mobile  |
| `--font-size-hex`            | 1.1rem  | Hex codes          |
| `--font-size-button`         | 1rem    | Buttons            |

### Radius and icons

| Token           | Value | Used for            |
| --------------- | ----- | ------------------- |
| `--radius-card` | 24px  | Palette corners     |
| `--radius-pill` | 999px | Pill-shaped buttons |
| `--icon-size`   | 20px  | Lock and copy icons |

### Components

**Buttons:** one shared `.btn` style with two variants: primary (solid charcoal) and secondary (outline).

## Built with

- HTML
- CSS (Flexbox, media queries, custom properties)
- Vanilla JavaScript (no libraries)
- GitHub Pages

## What I learned

- Turning the WCAG contrast formula into JavaScript, so every colour gets a real accessibility score
- Building a mini design system with CSS custom properties (design tokens) and button variants
- Managing UI state with classList, for example locking colours so they survive a new palette
- Using the Clipboard API to copy hex codes and a full CSS export, with "Copied!" feedback
- Fixing "sticky hover" on touch screens with a (hover: hover) media query
- Debugging with the browser console and fixing my own mistakes step by step

## How I built it

I used Claude (an AI assistant) as a tutor and code reviewer while building Paletta. It gave me small tasks,
explained new concepts, and reviewed my code, and I wrote and debugged most of the code myself. For a few harder parts,
like the WCAG luminance formula and the CSS export function, Claude gave me example code, and I typed it in, tested it and learned how it works.
Claude also helped me convert my logo to SVG and write the style guide tables.

## What's next

- Colour harmonies
- Saving favourite palettes
- A Figma version
