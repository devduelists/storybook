Patch and Loop, the two Dev Duelists characters. Transparent WebP, each marking one solid fill with a `dd-ink` contour. Every pose comes in two cuts: plain, for ivory or silver grounds, and `-Outline`, with an ivory outline, for charcoal grounds.

Patch (accent `dd-yellow`, face `dd-silver`), 540 × 720:

- `Patch-P7-ui.webp`: studying a yellow jigsaw piece.
- `Patch-Lost-ui.webp`: frowning at two jigsaw pieces that don't fit. The connection-lost pose.
- `Patch-Search-ui.webp`: crouched over scattered pieces, one in hand. The searching or loading pose.
- `Patch-Solved-ui.webp`: holding a finished four-piece square, smiling. The success pose.

Loop (accent `dd-lime`), 480 × 720 (`L1` 574 × 720):

- `Loop-L1-ui.webp`: holding a drawn card with a duel disk on her opposite forearm.
- `Loop-Duel-ui.webp`: duel stance, a card raised by her face, the duel disk across her body. The duel-screen pose.
- `Loop-Invite-ui.webp`: holding a face-down card over an empty table. The empty-room pose.
- `Loop-Shuffle-ui.webp`: shuffling cards from hand to hand. The waiting or matchmaking pose.

Avatars, 192 × 192, ivory ground baked in: `Patch-Avatar-ui.webp`, `Loop-Avatar-ui.webp`, head and shoulders. Square tiles only, never cropped to a circle.

Each file above also has its `-Outline-ui.webp` cut. The turnarounds, `Patch-Turnaround.webp` (1575 × 999) and `Loop-Turnaround.webp` (1536 × 1274), show front, three-quarter, profile and rear views with head studies, as reference for new views.

The `-ui` files are cut to 720px on the long side (avatars 192px), twice the largest size a screen shows. In React, use `<Character name pose outline />` rather than these paths.

Together: Patch left, Loop right, bottoms aligned, Patch at three quarters of Loop's height. Do not redraw, recolour or crop into the figures.
