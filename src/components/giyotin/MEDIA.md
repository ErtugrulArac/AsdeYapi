# Giyotin product presentation

The inline SVG replaces the retired WebP frame sequence. It contains a fixed
motor box, fixed side rails, a fixed lower sash and two moving glazed sashes.
It has no background rectangle or external image, video, animation dependency,
frame fetch or preload. Glass gradients preserve the page background.

Reference: 5207d275ae3c43f2a5b8b0838a3525eb.MP4. The three-panel arrangement and
telescopic movement are illustrated front-on; this is a schematic, not a
dimensioned shop drawing.

Upper sash: y = 500 - 428p. Middle sash:
y = 504 - 214 × max(0, 2p - 1). Fixed sash: y = 508.
The 218-unit sashes meet at y = 72, 290, 508 and 726 when fully closed.
The middle sash is picked up in the second half of the upper sash's travel.
The starting positions are staggered slightly to reveal the stacked profiles.

The transparent scroll track and the colored visible scene are separate. Only
the scene pins beneath the shared header and section navigation; the track has
no background or bottom padding. Its end meets the pricing section directly.
Scene height, product height and scroll distance are measured once and frozen
in pixels until viewport width changes. Toolbar-only height changes cannot
stretch the track or alter progress. The SVG viewBox remains unchanged.
The first 10% of travel holds open;
the 10–78% interval drives the mechanism; the last 22% holds fully closed while
the complete product is still visible. Passive scrolling schedules at most one
RAF; only SVG transforms change, with no React scroll state.

When the product track is outside the viewport RAF updates stop. Reduced motion and
no-JavaScript show the fully closed SVG with no extra pin distance. Short mobile
screens reserve vertical space for the unchanged floating contact controls.

Gallery stills: hero.webp (680 × 1280, daytime at 09.000), night.webp (540 × 960,
IMG_0018.MP4 at 18.000), and social.jpg (1200 × 630).

Hero video: exactly 00:10.000–00:20.000 of the daytime source, re-encoded as
540 × 960 / 24 fps H.264 baseline, yuv420p, no audio. File: hero-10-20.mp4,
882,925 bytes. The moov atom precedes mdat (faststart). Its first decoded frame
is hero-poster.webp, 23,244 bytes. Source resolution is not enlarged.

The hero reuses the cam balcony poster-first lifecycle, shared hero CSS and
pause/play styling. Its video URL is absent from initial HTML and is attached
after load, poster decode and an idle slot. First-frame confirmation controls
the fade-in. Reduced motion, reduced data, Save-Data and slow connections keep
the poster. Autoplay denial or media error retains the poster.
