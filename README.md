# Silent Night (Requiem): string quintet in Walzer

Franz Gruber's "Stille Nacht" (public domain) for Violin I, Violin II, Viola, Cello and
Double Bass, written as a Walzer song (https://github.com/DominikScholz/walzer, v0.2.0).
It's built on David Lucas's nylon-string guitar duet (`/workspace/songsterr/silent-night-nylon-duet-v5.gp5`),
with the drama of Verdi's Requiem added.

- Key C major (the intro is C minor), 6/8, quarter = 66 (Walzer `bpm: 88`, since a Walzer bar
  has four beats, so one Walzer bar is one 6/8 bar of six eighth-note steps). 56 bars, about 2:33 plus an 8-second ring-out.
- Form: Intro (4 bars), then Verse 1 (24 bars, the duet as written), then Verse 2 (24 bars, Requiem), then Coda (4 bars).

## Files
- `song.js`: the Walzer song. You can paste it into the editor, where the import line is optional.
- `index.html`: the standalone player page. It holds a copy of the `walzerjs@0.2.0` npm
  package (dist-lib and public/engine, MIT) under `walzer/`, so everything loads from the same origin.


## Known Walzer 0.2.0 issue
Some FluidR3 `gm_violin`, `gm_viola` and `gm_string_ensemble_1` zones decode a little past full scale.
The 0.2.0 engine rejects them with "Invalid sample asset". The page clamps decoded audio to -1..1
before Walzer sees it. Walzer itself isn't modified. The same song pasted into the public
editor may hit that error until it's fixed upstream.
