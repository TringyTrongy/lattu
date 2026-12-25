---
name: Lattu
description: A painted wooden top on a sunny floor, above a pink bench where you paint it.
colors:
  pink: "#c2185b"
  pink-deep: "#9c0f47"
  pink-wash: "#ffe3ee"
  white: "#ffffff"
  floor: "#d5dade"
  ink: "#2b0a1b"
  wood: "#c08a4e"
  paint-yellow: "#f7ce26"
  paint-blue: "#3f4ac4"
  paint-red: "#d92b2b"
  paint-green: "#12915a"
  paint-white: "#f7f3ea"
  paint-black: "#1b1a1d"
typography:
  display:
    fontFamily: "Lemonada, serif"
    fontSize: "clamp(4.4rem, 11vw, 10rem)"
    fontWeight: 700
    lineHeight: 1
  count:
    fontFamily: "Lemonada, serif"
    fontSize: "3.4rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "\"tnum\""
  headline:
    fontFamily: "Lemonada, serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Lemonada, serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.15
  question:
    fontFamily: "Lemonada, serif"
    fontSize: "clamp(1.2rem, 1.9vw, 1.7rem)"
    fontWeight: 700
    lineHeight: 1.15
  button:
    fontFamily: "Lemonada, serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.15
  status:
    fontFamily: "Hind, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Hind, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hind, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.5
  footnote:
    fontFamily: "Hind, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Hind, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  bar: "0.6rem"
  pill: "2rem"
  round: "50%"
spacing:
  xs: "0.4rem"
  sm: "0.6rem"
  md: "0.8rem"
  lg: "1rem"
  xl: "1.6rem"
  page: "clamp(1.1rem, 3vw, 3rem)"
components:
  button-pull:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 1.8rem"
    height: "3.4rem"
  button-pull-hover:
    backgroundColor: "{colors.pink-wash}"
  button-poke:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3.4rem"
  button-poke-hover:
    backgroundColor: "{colors.pink-deep}"
  button-preset:
    textColor: "{colors.white}"
    typography: "{typography.body}"
    padding: "0"
    height: "2.75rem"
  paint-swatch:
    rounded: "{rounded.round}"
    size: "2.2rem"
---

# Design System: Lattu

## Overview

**Creative North Star: "The Top in the Chalk Circle"**

The page is a toy and the floor it spins on. The first thing seen is a painted wooden top on a sunlit, cracked grey floor inside a chalk circle, with the name set large over it. Below the floor is a flat pink bench: the disc you paint, the string you pull, and the colours you will see. After the bench, the explanation returns to the pale floor grey.

The interface is flat and loud so that the top is the only thing with depth. Controls are few, round and large. Words are first person, plain and playful. The colour a person mixes is the content, so the interface keeps to pink, white, floor grey and ink, and leaves every other hue to the paint.

**Key Characteristics:**
- Full-width bands of flat colour: floor, pink, floor.
- One rendered object with real light and shadow; everything else flat.
- A rounded display face for the few things that speak, a plain sans for the rest.
- Circles and pills, echoing the disc and the top.
- Results are withheld (hatched) until the string has been pulled once.

## Colors

One saturated pink, one pale grey, white and a plum-black ink, around six paints that belong to the toy.

### Primary
- **Bench Pink** (`pink`): the page and bench background, the name and the section headings on floor grey, and the browser theme colour.
- **Pressed Pink** (`pink-deep`): hover on the outlined button and on links.
- **Pink Wash** (`pink-wash`): hover on the white pull button.

### Neutral
- **White** (`white`): text, outlines, rings and focus on pink; the fill of the pull button.
- **Floor Grey** (`floor`): the play area behind the canvas, the explanation band and the icon tile.
- **Plum Ink** (`ink`): text on floor grey and on white, the checkbox accent, and focus outlines on floor grey.

### Paint
- **Yellow, Blue, Red, Green, White, Black** (`paint-*`): swatches, disc slices, preset bars and the top itself. Ring results are computed from these by averaging in linear light; they are data, not tokens.
- **Wood** (`wood`): the hub of the painting disc.

### Named Rules
**The Paint Owns Colour Rule.** Any hue other than pink, white, floor grey, ink and the shades of pink is something the person can paint with or a thing the top is made of.

**The Withheld Answer Rule.** Before the first pull, a result is a white diagonal hatch (6px stripes at 45 degrees, `#ffffff38`), never a colour.

## Typography

**Display Font:** Lemonada 700 (with `serif`)
**Body Font:** Hind 400 and 600 (with `sans-serif`)

Both are self-hosted WOFF2 files. Lemonada is round and hand-made in feel; Hind stays out of its way.

### Hierarchy
- **Display** (`display`): the name, once, in pink on the floor.
- **Count** (`count`): turns a second, with tabular figures and a 1.2em minimum width so it does not jitter. 2.6rem at 860px and below.
- **Question** (`question`): the line under the name, at most 15em wide.
- **Headline** (`headline`): explanation headings, pink on floor grey.
- **Title** (`title`): the results heading on the bench, white.
- **Button** (`button`): the pull button only.
- **Status** (`status`): the one line that answers each action.
- **Body** (`body`): paragraphs and preset buttons.
- **Label** (`label`): the paint legend, the outlined button, the count's unit.
- **Footnote** (`footnote`): the footer.
- **Caption** (`caption`): paint names and ring counts.

Headings and other Lemonada text use balanced wrapping.

### Named Rules
**The Few Voices Rule.** Lemonada is for the name, the question, headings, the count and the pull button. Everything else is Hind.

## Layout

Three stacked bands share one side padding (`page`).

- **Play:** full width, 62svh and at least 26rem (47svh and 24rem at 860px and below). The canvas fills it; name, question and count sit on top at the left.
- **Bench:** three columns for disc, controls and results (15–21rem, at least 20rem, 14–19rem), aligned to the top, gap 1.6rem by `clamp(1.6rem, 4vw, 4.4rem)`. It begins on the first screen so the string stays in reach.
- **Explanation:** three equal columns, with a two-column footer across them.

At 1000px and below the bench becomes two columns and the results span the width in three across. At 860px and below everything is one column, the controls move above the disc, and the disc is at most 19rem, centred. The top is framed to the right of the text when wide and below it when narrow.

## Elevation & Depth

The interface has no shadows. Depth comes from flat bands of colour. The only light and shadow are inside the rendered scene: one warm sun from the upper left, a cool sky fill, the top's cast shadow and gloss, on a textured floor with a crack and a chalk ring.

### Named Rules
**The One Solid Thing Rule.** Only the top has volume. Controls and panels never get a drop shadow or a gradient fill; the hatch is the one patterned fill.

## Shapes

- **Circles** for the disc, the swatches and the icon's idea of a top.
- **Pills** (`pill`) for the two action buttons.
- **Soft bars** (`bar`): each result is a pair, paint mix rounded on the left and the seen colour rounded on the right, split by a 4px white rule.
- Lines are 2px white on swatches and the outlined button. Disc slices are separated by a faint dark hairline; the painted rings on the top have dark grooves between them.

## Components

### Buttons
Big, round and plain.
- **Pull** (`button-pull`): white pill with ink text, the one filled action. Reads "Pull the string", then "Pull it again" while the top is up.
- **Poke** (`button-poke`): 2px white outline on pink, Hind 600. Disabled at 60% opacity with the default cursor when the top is down or motion is reduced.
- **Preset** (`button-preset`): underlined text, no box, wrapping in a row.
- Hover styles apply only on devices that can hover.

### Paint picker
Six radio buttons as 2.2rem circles with a 2px white edge and the name beneath. Selected: 4px white ring offset 2px, plus a heavier, underlined name. Keyboard focus: 4px ink ring offset 2px.

### Checkbox
A native 1.35rem checkbox with ink accent and its label in one 2.75rem row ("Slow it down 30 times").

### Painting disc (signature)
The top seen from above: three rings of twelve slices round a wood hub, filled flat. Tap or drag to paint. Arrows move a cursor (white line over a dark one, so it shows on any paint) and Enter paints. The page background's white outline marks focus on the disc itself.

### Results list
One entry per ring: a bar split in proportion to the paints, beside the colour the eye would see (hatched until the first pull), with the ring's name and paint counts in words below.

### Status line
One sentence, announced politely, that says what just happened.

### Focus
3px white outline offset 3px by default; ink on floor grey.

### Motion
Movement belongs to the top: the string pull brings it up over 0.7 seconds, then physics runs it until it falls. There are no interface transitions. With reduced motion the top is shown still with the blended colours, the page says so, and Poke is disabled.

## Do's and Don'ts

### Do:
- **Do** keep the bench flat pink with white type, and the other bands floor grey with ink type.
- **Do** say in words what colour alone shows: paint names under swatches, counts under results.
- **Do** keep touch targets at least 2.75rem high.
- **Do** average paint in linear light before showing a result.
- **Do** keep the name the only display-size type.

### Don't:
- **Don't** introduce a new accent hue; it would read as paint.
- **Don't** show a blended colour before the first pull.
- **Don't** add shadows, cards or gradients to the interface.
- **Don't** call the paints real pigments.
