// Silent Night (Requiem) — a string quintet for Walzer.
// Built on David Lucas's nylon-string guitar duet (silent-night-nylon-duet-v5.gp5):
// same key (C major), 6/8 meter, quarter = 66, the duet's melody, its chords and its
// rolling "bass-3rd-octave" eighth-note accompaniment (now in the viola).
// One Walzer bar = one 6/8 bar = six eighth-note steps (bpm 88 -> quarter note = 66).
// Form: Intro "omen" (4 bars, Cm - Ab - Db/F (Neapolitan) - G7b9) | Verse 1, hushed, as the duet (24) |
//       Verse 2, Requiem: darker chords, cello tremolo, climax on a high E (24) |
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

// ---------- Cello: the duet's bass line (verse 1), tremolo in the intro and verse 2 ----------
const vcLegato = line(
  rest(4),
  [ "c3","c3","c3","c3","b2","g2","c3","c3","f2","a2","c3","c3",
    "f2","a2","c3","c3","g2","g2","c3","c3","c3","g2","c3","c3" ],
  rest(24),
  ["c3", "c3", "c3", "~"],
);
const t = (n) => `${n}!6`;                            // six eighths, each played as 4 tremolo strokes
const vcTremolo = line(
  [t("c3"), t("ab2"), t("f2"), t("g2")],
  rest(24),
  [ t("c3"), t("c3"), t("c3"), t("a2"), t("b2"), t("g2"), t("a2"), t("ab2"),
    t("f2"), t("d3"), t("g2"), t("e2"), t("d3"), t("f#2"),
    t("g2"), "c3!4 eb3!2", t("d3"), t("g2"), t("ab2"), t("g2"),
    t("c3"), t("g2"), t("c3"), t("c3") ],
  rest(4),
).replaceAll("~", "~!6");

// ---------- Double bass: the root an octave lower; sparse, then a throbbing pedal ----------
const db = line(
  ["c2", "ab1", "f1", "g1"],
  [ "c2","~","~","~","~","g1","c2","~","f1","~","c2","~",
    "f1","~","c2","~","g1","~","c2","~","~","g1","c2","~" ],
  [ "c2","c2","c2","a1","b1","g1","a1","ab1","f1","d2","g1","e1",
    "d2","f#1","g1","c2@4 eb2@2","d2","g1","ab1","g1","c2","g1","c2","c2" ],
  ["c2", "c2", "c2", "~"],
);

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
const cello = stack(
  bowed(note(vcLegato).sound("gm_cello")).gain(0.7),
  note(vcTremolo).ply(4).sound("gm_cello").adsr(0.01, 0.05, 0.8, 0.08)
    .velocity(dyn).humanize(0.2).gain(0.45),
).pan(0.76);
const bass = bowed(note(db).sound("gm_contrabass")).tremolo(5, 0.25)
  .lpf(1800).gain(0.75).pan(0.55);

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
