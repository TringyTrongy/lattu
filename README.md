# Lattu

Paint a wooden top half yellow and half blue. Pull the string. You won't get green.

**[Pull the string](https://tringytrongy.github.io/lattu/)**

![A half yellow, half blue top spins into a pinkish grey, then shows its paint again in slow motion.](media/lattu.gif)

- Paint three rings of twelve slices, or start from a ready one.
- Slow it down 30 times and your paint comes back.
- Poke it. It answers by going round in a circle.

James Forbes tried this with coloured tops, and James Clerk Maxwell watched in 1849. In 1855 Maxwell wrote that "blue and yellow do not make green, but a pinkish tint" (quoted on [Wikipedia](https://en.wikipedia.org/wiki/Color_triangle)).

## How it works

- `src/top.js` is a heavy top on a fixed point, stepped 2,500 times a second. The tests check that energy and spin stay put when nothing rubs, that it circles at the speed the textbook formula gives, and that it stands or falls on the right side of the limit (about 16 turns a second here).
- Colours are averaged as light, not as the numbers a screen stores. Averaging those numbers would come out too dark.
- `src/look.js` draws it in WebGL 2. Each point on the paint is the exact average of the stretch that passes in 1/25 of a second, which stands in for your eye.

Plain HTML, CSS and JavaScript, with no build step. `npm start` serves it and `npm test` runs the tests.

## Limits

- The weights, the size and the pull are numbers I chose, not a lattu I weighed.
- The point never wanders over the floor. Real ones do.
- For the first 0.7 seconds, while the string pulls, the lift is drawn and not calculated.
- Once the rim touches the floor, the last roll is drawn, not calculated.
- 1/25 of a second is a round figure. Your eye changes with the light.
- The tint depends on the exact yellow and blue. Mine come out pinkish grey.

Built with Claude Code. Fonts: Lemonada and Hind, both under the Open Font License. Code: MIT.
