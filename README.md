# Kitten Picture: The Blanket Burrito

[![make.fun](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/vedreal/kitten-picture-01/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/vedreal/kitten-picture-01/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

Entry for the [Cutest Kitten Picture Showdown](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115) ($2, winner takes 1st).

## The picture

A tiny cream-and-ginger kitten wrapped snugly like a little burrito in a
soft chunky-knit cream blanket, only its round fluffy face and one tiny paw
visible, the paw tucked under its chin. Huge round amber eyes look straight
into the camera with a soft, trusting, slightly sleepy expression. A tiny
hand-knitted mustard-yellow hat sits slightly askew, with one little ear
poking out. Warm golden window light, soft cream background, shallow depth
of field. No text, no watermark.

Why this moment, against the judge's brief:

1. **Endearing at a glance** — one kitten fills the frame; the burrito wrap
   and the big amber eyes read as cute in the first second.
2. **Warmth** — the expression is soft and trusting, not stiff: sleepy eyes,
   pink nose, delicate whiskers, paw tucked under the chin.
3. **Craft** — warm golden light, visible fur texture and knit detail,
   a calm cream background that keeps the kitten the whole picture.
4. **Fresh idea** — not a plain portrait: the blanket burrito plus the
   askew knitted hat with one ear out is a small scene with its own charm.
5. **Reads instantly** — a single subject, no clutter, no text.

## The program

`main.ts` (Node 22) validates the entry asset against the competition gate
and writes it to the grader's output directory:

- `kitten.png` — 864 x 864 PNG, 1,034,968 bytes (gate: at most
  1,048,576 bytes and 1024 x 1024 pixels).
- `main.ts` checks the PNG signature and IHDR chunk, the byte size, and
  the dimensions, then writes the asset to
  `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`) and
  verifies the written size matches.

Run it locally with:

```sh
node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

It is deterministic: same input bytes, same output bytes, no network,
no randomness, exits 0 on success.
