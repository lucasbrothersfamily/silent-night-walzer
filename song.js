// Silent Night (Requiem) — a string quintet for Walzer.
// Built on David Lucas's nylon-string guitar duet (silent-night-nylon-duet-v5.gp5):
// same key (C major), 6/8 meter, quarter = 66, the duet's melody, its chords and its
// rolling "bass-3rd-octave" eighth-note accompaniment (now in the viola).
// One Walzer bar = one 6/8 bar = six eighth-note steps (bpm 88 -> quarter note = 66).
// v2: cello and double bass rewritten as short, accented, stabbing arpeggios.
// Form: Intro "omen" (4 bars, Cm - Ab - Db/F (Neapolitan) - G7b9) | Verse 1, hushed, as the duet (24) |
//       Verse 2, Requiem: darker chords, stabbing cello/bass arpeggios, climax on a high E (24) |
//       Coda, minor-plagal sigh to a pianissimo C major chord (4).  56 bars, about 2:33.
import { curve, note, song, stack } from "walzerjs";

const b = (s) => `[${s}]`;                         // one bar of notation
const line = (...sections) => `<${sections.flat().map(b).join(" ")}>`;
const rest = (n) => Array(n).fill("~");

// ---------- Violin 1: the melody ----------
const melodyV1 = [ // the duet melody, exact (written pitch)
  "g4@3 a4 g4@2", "e4", "g4@3 a4 g4@2", "e4",
  "d5@3 c5 d5@2", "b4", "c5@3 b4 c5@2", "g4@4 ~@2",
  "a4@4 a4@2", "c5@3 b4 a4@2", "g4@3 a4 g4@2", "e4",
  "a4@4 a4@2", "c5@3 b4 a4@2", "g4@3 a4 g4@2", "e4@4 ~@2",
  "b4@4 b4@2", "d5@3 c5 b4@2", "c5", "e5",
  "c5@3 g4 e4@2", "g4@3 f4 d4@2", "c4", "c4@4 ~@2",
];
const melodyV2 = [ // an octave higher, operatic: held climaxes on G over Ab and a top E
  "g5@3 a5 g5@2", "e5", "g5@3 a5 g5@2", "e5",
  "d6@3 c6 d6@2", "b5", "c6@3 b5 c6@2", "g5",
  "a5@4 a5@2", "c6@3 b5 a5@2", "g5@3 a5 g5@2", "e5",
  "a5@4 a5@2", "c6@3 b5 a5@2", "g5@3 a5 g5@2", "e5@4 ~@2",
  "b5@4 b5@2", "d6@3 c6 b5@2", "c6", "e6",
  "c6@3 g5 e5@2", "g5@3 f5 d5@2", "c5", "c5",
];
const v1 = line(
  ["g4@3 ab4 g4@2", "eb4", "f4@3 ab4 db5@2", "b4"],   // intro: the opening motif in C minor
  melodyV1, melodyV2,
  ["g5@3 a5 g5@2", "ab5@3 g5@3", "e5", "~"],         // coda
);

// ---------- Violin 2: inner harmony ----------
const v2 = line(
  ["eb4", "c4", "db4", "ab4"],
  [ "e4", "c4", "e4", "c4", "b4", "g4", "e4", "e4",
    "f4", "a4@3 g4 f4@2", "e4@3 f4 e4@2", "c4", "f4@4 f4@2", "a4@3 g4 f4@2",
    "e4@3 f4 e4@2", "c4@4 ~@2", "g4@4 g4@2", "b4@3 a4 g4@2", "g4", "c5",
    "e4@3 e4 c4@2", "b3@3 d4 b3@2", "ab3", "g3@4 ~@2" ],
  [ "e5@3 f5 e5@2", "c5", "e5@3 f5 e5@2", "c5", "b5@3 a5 b5@2", "g5@3 f5@3", "e5", "eb5",
    "f5@4 f5@2", "a5@3 g5 f5@2", "e5@3 f5 e5@2", "c#5", "f5@4 f5@2", "a5@3 g5 f#5@2",
    "e5@3 f5 e5@2", "c5", "g5@4 g5@2", "b5@3 ab5 g5@2", "ab5", "g5",
    "e5@3 e5 c5@2", "b4@3 d5 b4@2", "ab4", "g4" ],
  ["e5@3 f5 e5@2", "f5@3 e5@3", "c5", "~"],
);

// ---------- Viola: the duet's rolling accompaniment, then sustained harmony ----------
const arp = (lo, mid, hi) => `${lo} ${mid} ${hi} ${mid} ${hi} ${mid}`;
const va = line(
  ["c4", "ab3", "ab3", "d4"],
  [ arp("c3","e3","c4"), arp("c3","g3","c4"), arp("c3","e3","c4"), arp("c3","g3","c4"),
    arp("b2","g3","b3").replace("b2", "d3"), arp("d3","g3","d4"), arp("c3","e3","g3"), arp("c3","e3","c4"),
    arp("c3","f3","c4"), arp("c3","f3","c4"), arp("c3","e3","c4"), arp("c3","g3","c4"),
    arp("c3","f3","c4"), arp("c3","f3","c4"), arp("c3","e3","c4"), arp("c3","g3","c4"),
    arp("d3","g3","d4"), arp("d3","g3","d4"), arp("c3","e3","g3"), arp("c3","g3","c4"),
    arp("c3","e3","g3"), arp("d3","g3","b3"), arp("c3","f3","ab3"), arp("c3","e3","g3") ],
  [ "g4", "g4", "g4", "e4", "g4", "d4", "a4", "c5",
    "c5", "f4", "g4", "g4@3 bb4@3", "a4", "c5",
    "c5", "g4@4 gb4@2", "d4", "f4@3 ab4@3", "f4", "c5",
    "g4", "f4", "f4", "e4" ],
  ["c5", "d5@3 c5@3", "g4", "~"],
);

// ---------- Cello + Double bass: stabbing arpeggios (v2) ----------
// Short, accented chord-tone stabs. Intro, verse 2 and climax: cello plays
// root - 5th - octave - (rest) - 10th (= the third, an octave up) - (rest);
// the double bass doubles the root an octave lower on the downbeat and answers
// with the octave on the second dotted-quarter beat, so the two interlock.
// Verse 1: gentle, sparse pizzicato-like stabs on the downbeat only, with a soft
// off-beat answer from the cello in the second half. Coda: a few soft stabs, then silence.

const vc = line(
  "c3 g3 c4 ~ eb4 ~", "ab2 eb3 ab3 ~ c4 ~", "f2 ab2 db3 ~ f3 ~", "g2 d3 g3 ~ b3 ~", "c3 ~ ~ ~ ~ ~", "c3 ~ ~ ~ ~ ~", "c3 ~ ~ ~ ~ ~", "c3 ~ ~ ~ ~ ~",
  "b2 ~ ~ ~ ~ ~", "g2 ~ ~ ~ ~ ~", "c3 ~ ~ ~ ~ ~", "c3 ~ ~ ~ ~ ~", "f2 ~ ~ ~ ~ ~", "a2 ~ ~ ~ ~ ~", "c3 ~ ~ ~ ~ ~", "c3 ~ ~ ~ ~ ~",
  "f2 ~ ~ ~ ~ ~", "a2 ~ ~ ~ ~ ~", "c3 ~ ~ ~ ~ ~", "c3 ~ ~ ~ ~ ~", "g2 ~ ~ d3 ~ ~", "g2 ~ ~ d3 ~ ~", "c3 ~ ~ g3 ~ ~", "c3 ~ ~ g3 ~ ~",
  "c3 ~ ~ g3 ~ ~", "g2 ~ ~ d3 ~ ~", "c3 ~ ~ g3 ~ ~", "c3 ~ ~ g3 ~ ~", "c3 g3 c4 ~ e4 ~", "c3 g3 c4 ~ e4 ~", "c3 g3 c4 ~ e4 ~", "a2 e3 a3 ~ c4 ~",
  "b2 d3 g3 ~ b3 ~", "g2 d3 g3 ~ b3 ~", "a2 e3 a3 ~ c4 ~", "ab2 eb3 ab3 ~ c4 ~", "f2 c3 f3 ~ a3 ~", "d3 a3 d4 ~ f4 ~", "g2 d3 g3 ~ b3 ~", "e2 g2 bb2 ~ c#3 ~",
  "d3 a3 d4 ~ f4 ~", "f#2 a2 c3 ~ d3 ~", "g2 d3 g3 ~ b3 ~", "c3 g3 c4 ~ eb3 ~", "d3 a3 d4 ~ f4 ~", "g2 d3 g3 ~ b3 ~", "ab2 eb3 ab3 ~ c4 ~", "g2 d3 g3 ~ b3 ~",
  "c3 g3 c4 ~ e4 ~", "g2 d3 g3 ~ b3 ~", "c3 g3 c4 ~ eb4 ~", "c3 g3 c4 ~ e4 ~", "c3 ~ ~ ~ ~ ~", "c3 ~ ~ ab2 ~ ~", "c3", "~",
);
const db = line(
  "c2 ~ ~ c3 ~ ~", "ab1 ~ ~ ab2 ~ ~", "f1 ~ ~ f2 ~ ~", "g1 ~ ~ g2 ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~",
  "b1 ~ ~ ~ ~ ~", "g1 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "f1 ~ ~ ~ ~ ~", "a1 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~",
  "f1 ~ ~ ~ ~ ~", "a1 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "g1 ~ ~ ~ ~ ~", "g1 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~",
  "c2 ~ ~ ~ ~ ~", "g1 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ c3 ~ ~", "c2 ~ ~ c3 ~ ~", "c2 ~ ~ c3 ~ ~", "a1 ~ ~ a2 ~ ~",
  "b1 ~ ~ b2 ~ ~", "g1 ~ ~ g2 ~ ~", "a1 ~ ~ a2 ~ ~", "ab1 ~ ~ ab2 ~ ~", "f1 ~ ~ f2 ~ ~", "d2 ~ ~ d3 ~ ~", "g1 ~ ~ g2 ~ ~", "e1 ~ ~ e2 ~ ~",
  "d2 ~ ~ d3 ~ ~", "f#1 ~ ~ f#2 ~ ~", "g1 ~ ~ g2 ~ ~", "c2 ~ ~ eb2 ~ ~", "d2 ~ ~ d3 ~ ~", "g1 ~ ~ g2 ~ ~", "ab1 ~ ~ ab2 ~ ~", "g1 ~ ~ g2 ~ ~",
  "c2 ~ ~ c3 ~ ~", "g1 ~ ~ g2 ~ ~", "c2 ~ ~ c3 ~ ~", "c2 ~ ~ c3 ~ ~", "c2 ~ ~ ~ ~ ~", "c2 ~ ~ ~ ~ ~", "c2", "~",
);

// Accents: strong on the downbeat and on the off-beat stab (4th eighth).
const stabAccent = "1 .55 .75 1 .8 .5";

// ---------- Dynamics: one level per bar (curve eases between them) ----------
const dynamics = [
  0.30, 0.45, 0.65, 0.85,                                         // intro swell
  0.40, 0.40, 0.42, 0.42, 0.42, 0.42, 0.42, 0.40, 0.45, 0.48, 0.45, 0.42,
  0.45, 0.48, 0.45, 0.42, 0.48, 0.52, 0.56, 0.60, 0.52, 0.48, 0.42, 0.40, // verse 1
  0.50, 0.52, 0.55, 0.60, 0.62, 0.66, 0.66, 0.75, 0.62, 0.66, 0.66, 0.72,
  0.72, 0.78, 0.78, 0.82, 0.86, 0.92, 0.98, 1.00, 0.85, 0.70, 0.55, 0.42, // verse 2
  0.32, 0.26, 0.20, 0.15,                                         // coda
];
const dyn = curve(dynamics);

// Soft bowed attacks; each instrument placed across the stage, left to right.
const bowed = (p) => p.adsr(0.12, 0.3, 0.9, 0.9).velocity(dyn);

const violin1 = bowed(note(v1).sound("gm_violin")).vib(5.5, 0.12).gain(0.9).pan(0.22);
const violin2 = bowed(note(v2).sound("gm_violin")).gain(0.6).pan(0.38);
const viola = bowed(note(va).sound("gm_viola")).gain(0.62).pan(0.6);
// Short, dry stabs: fast attack, quick decay, almost no sustain, short release.
const stab = (p) => p.adsr(0.002, 0.3, 0.25, 0.15).gate(0.8);
const cello = stab(note(vc).sound("gm_pizzicato_strings")).accent(stabAccent).velocity(dyn)
  .hpf(60).gain(1.25).pan(0.76);
const bass = stab(note(db).sound("gm_pizzicato_strings")).accent(stabAccent).velocity(dyn)
  .hpf(30).lpf(1400).gain(1.2).pan(0.55);

export default song(
  {
    title: "Silent Night (Requiem)",
    bpm: 88,      // four Walzer beats per bar = one 6/8 bar at quarter = 66
    bars: 56,
    loop: false,
    tail: 8,
    seed: 7,
    each: (track) => track.room(0.35).roomsize(5).roomlp(7000),
    master: { gain: 1.2, ceiling: -1 },
  },
  { violin1, violin2, viola, cello, bass },
);
