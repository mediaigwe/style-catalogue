// Pamtech house styles: the looks taught and approved in the smart-edit skill
// (~/.claude/skills/smart-edit), added as their own "PM" group so they can be
// picked next to the Brand Nat codes. Loaded after styles.js and sketches.js.
// Kept in its own file so a new copy of the pack doesn't overwrite it.
(function(){
  const R = (x, y, w, h, c, rx = 1.5, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}" ${ex}/>`;
  const O = (cx, cy, r, c, ex = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" class="${c}" ${ex}/>`;
  const P = (d, c, ex = '') => `<path d="${d}" class="${c}" ${ex}/>`;
  const FONT = { heavy: "font-family:'Inter Tight',sans-serif;font-weight:800", sans: "font-family:Inter,sans-serif;font-weight:600",
    serif: "font-family:'Instrument Serif',serif;font-style:italic" };
  const T = (x, y, s, size, c, kind = 'heavy', anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" class="${c}" style="${FONT[kind]}">${s}</text>`;
  const rot = (deg, cx, cy, inner) => `<g transform="rotate(${deg} ${cx} ${cy})">${inner}</g>`;
  const bg = c => R(0, 0, 90, 160, c, 0);
  const F = (x = 45, y = 96, s = 1, c = 'f', bottom) => {
    const b = bottom ?? y + 64 * s;
    return P(`M${x - 28 * s} ${b} Q${x - 28 * s} ${y + 22 * s} ${x} ${y + 20 * s} Q${x + 28 * s} ${y + 22 * s} ${x + 28 * s} ${b} Z`, c) + O(x, y, 12 * s, c);
  };
  const D = () => bg('r') + F();
  const cap = (y = 132) => T(45, y, 'keep it', 6.5, 'wh', 'sans') + T(45, y + 9, 'simple', 9, 'a', 'serif');
  const sparkles = y => [24, 34, 44, 54, 64].map((x, k) => T(x, y, k === 4 ? '✦' : '+', 5, 'a', 'sans')).join('');
  const chip = (x, y, w, c) => R(x, y, w, 6, c, 3);

  const items = [
    { code: 'PM1', name: 'Warm-serif captions',
      what: 'Two to four white bold words at a time near the bottom, one keyword per caption in a big yellow italic serif. Pops in as you say it.',
      sk: D() + cap() },
    { code: 'PM2', name: 'Serif hook title + yellow pill',
      what: 'First 3 to 4 seconds: "Plain Accent" title up top with the accent word in yellow italic serif, small tracked caps under it, and a tilted yellow pill with the punch line.',
      sk: D() + T(38, 26, 'Plain', 11, 'wh', 'sans') + T(62, 26, 'Accent', 12, 'a', 'serif') + T(45, 34, 'S M A L L  C A P S', 3.6, 'wh', 'sans') + rot(-3, 45, 46, R(20, 41, 50, 10, 'y', 2) + T(45, 48.5, 'THE PILL', 6, 'i', 'heavy')) },
    { code: 'PM3', name: 'Hero word behind the head',
      what: 'The hook\'s key word in giant type sits behind your head (you are cut out in front), small support words around it and a script accent word overlapping it.',
      sk: bg('r') + T(45, 30, 'everybody is secretly', 4.5, 'wh', 'sans') + T(45, 72, 'ROOT', 30, 'a ol', 'heavy') + T(64, 50, 'for you', 8, 'wh', 'serif') + F(45, 96, 1, 'f o') },
    { code: 'PM4', name: 'Sparkle section titles',
      what: 'At each new part of the story: a row of twinkling + + + ✦ sparkles, "Label:" in bold and the title in a big yellow italic serif up top, for about 3 seconds.',
      sk: D() + sparkles(16) + T(45, 27, 'Lesson 1:', 6, 'wh', 'sans') + T(45, 41, 'Be patient', 12, 'a', 'serif') },
    { code: 'PM5', name: 'Payoff line',
      what: 'On the big moment: a small white lead line, then one huge yellow italic serif word pops in under it. If you say it again ("right now, right now") it punches bigger each time.',
      sk: D() + T(45, 110, 'and that is', 6, 'wh', 'sans') + T(45, 132, 'right now', 18, 'a', 'serif') + P('M72 118 l5 -4 M74 124 l6 0', 'sk', 'fill="none"') },
    { code: 'PM6', name: 'Punch-in jump cuts',
      what: 'Every silence cut alternates normal and 13% tighter framing, with a slow push-in inside each shot, so the cuts feel intentional.',
      sk: R(4, 18, 39, 70, 'r', 2) + F(23.5, 56, .55, 'f', 88) + R(47, 18, 39, 70, 'r', 2) + F(66.5, 60, .75, 'f', 88) + T(45, 102, '1.00 → 1.13', 6, 'i', 'sans') },
    { code: 'PM7', name: 'Explainer layouts (coral)',
      what: 'For tutorials: switch between full frame, a light panel on top with chips and diagrams, and a big numbered step header with you in a small card bottom-left. Coral accent.',
      sk: bg('off') + T(12, 34, '01', 22, 'c3', 'heavy', 'start') + T(12, 46, 'Build your', 7, 'i', 'heavy', 'start') + T(12, 56, 'folder', 9, 'c3', 'serif', 'start') + chip(12, 64, 34, 'c3') + R(8, 92, 34, 52, 'r', 4, 'filter="url(#sksh)"') + F(25, 112, .5, 'f', 144) },
    { code: 'PM8', name: 'Process flow',
      what: 'A row of three steps with arrows ("you talk → AI edits → you post") builds in one step at a time on the words, in a panel above you.',
      sk: D() + [10, 36, 62].map((x, k) => R(x, 20, 18, 16, 'wh', 3) + T(x + 9, 31, ['🎙', '🤖', '📲'][k], 7, 'i', 'sans')).join('') + P('M29 28 h5 M55 28 h5', 'sk', 'fill="none" marker-end="url(#skah)"') },
    { code: 'PM9', name: 'Head-room card',
      what: 'A rounded card draws itself in the space above your head, the title types on and lines fill in one by one, each in its own colour, with ticks as you say them.',
      sk: D() + R(14, 12, 62, 44, 'wh st', 4) + T(20, 22, 'The plan', 6, 'i', 'heavy', 'start') + ['c1', 'c2', 'c3'].map((c, k) => R(20, 28 + k * 8, 40, 3, c, 1.5)).join('') + P('M64 44 l2 2 l4 -4.5', 'sg', 'fill="none"') },
    { code: 'PM10', name: 'Dot grid counter',
      what: 'For any number: a dot grid fills dot by dot next to a big serif number, then some dots change colour with a label. Sits low, over your shirt.',
      sk: D() + Array.from({ length: 30 }, (_, k) => O(18 + (k % 10) * 4, 124 + Math.floor(k / 10) * 4, 1.4, k < 22 ? 'a' : 'wh')).join('') + T(70, 132, '1000', 9, 'wh', 'serif') },
    { code: 'PM11', name: 'Emoji faces that change colour',
      what: 'Small emoji faces at the frame edges with a short label under them, glowing red for a wrong belief or pain and green for proof or a win.',
      sk: D() + O(12, 90, 7, 'x', 'opacity=".35"') + T(12, 93, '😟', 7, 'i', 'sans') + O(78, 90, 7, 'g', 'opacity=".35"') + T(78, 93, '😄', 7, 'i', 'sans') + T(12, 103, 'before', 4, 'wh', 'sans') + T(78, 103, 'after', 4, 'wh', 'sans') },
    { code: 'PM12', name: 'Particle halo',
      what: 'A ring of glowing orange and white dots blooms low in the frame, twinkles, then drifts apart. For energy, groups of people or "everyone".',
      sk: D() + Array.from({ length: 14 }, (_, k) => { const a = k / 14 * Math.PI * 2; return O(45 + Math.cos(a) * 20, 132 + Math.sin(a) * 9, 1.3, k % 2 ? 'wh' : 'c3'); }).join('') },
    { code: 'PM13', name: 'Badges + meter',
      what: 'Small pill badges pop onto the frame for context, and a labelled bar fills or drains to a number ("Videographer job security: 8%").',
      sk: D() + R(10, 14, 70, 14, 'wh', 4) + T(14, 20, 'Job security', 4.5, 'i', 'sans', 'start') + R(14, 22, 62, 3, 'm', 1.5) + R(14, 22, 6, 3, 'x', 1.5) + chip(14, 36, 26, 'a') + chip(50, 36, 26, 'wh') },
    { code: 'PM14', name: 'Recap list',
      what: 'The points you have covered stack up one by one in the head-room as a list, then shrink away so the next idea has room.',
      sk: D() + [0, 1, 2].map(k => O(20, 20 + k * 9, 2, ['c1', 'c2', 'c3'][k]) + R(25, 18.5 + k * 9, 40 - k * 6, 3, 'wh', 1.5)).join('') },
    { code: 'PM15', name: 'Comment card CTA',
      what: 'A white rounded Instagram comment card appears up top near the end, types one keyword ("Comment LET\'S TALK"), and a heart pops.',
      sk: D() + R(12, 16, 66, 22, 'wh', 5, 'filter="url(#sksh)"') + O(20, 27, 4, 'm') + T(28, 25, 'Comment', 4.5, 'm2', 'sans', 'start') + T(28, 33, 'LET\'S TALK', 7, 'i', 'heavy', 'start') + T(71, 31, '♥', 7, 'x', 'sans') },
    { code: 'PM16', name: 'Handle end card',
      what: 'The last frame holds while the picture dims, the Instagram glyph pops in, then @pamtechmedia and a one-line tag rise up.',
      sk: D() + R(0, 0, 90, 160, 'd', 0, 'opacity=".55"') + R(36, 56, 18, 18, '', 5, 'fill="url(#skig)"') + T(45, 88, '@pamtechmedia', 7, 'wh', 'heavy') + T(45, 97, 'link in comments', 4.5, 'wh', 'sans') },
    { code: 'PM17', name: 'Pamtech brand fonts',
      what: 'Montserrat for captions and cards, League Spartan for headlines, numbers and pills, Glacial Indifference for small labels. Yellow italic serif keywords stay.',
      sk: bg('off') + T(45, 50, 'HEADLINE', 13, 'i', 'heavy') + T(45, 64, 'Body and captions', 6.5, 'i', 'sans') + T(45, 74, 'small label', 5, 'm2', 'sans') + T(45, 92, 'keyword', 12, 'c3', 'serif') },
    { code: 'PM18', name: 'House sound',
      what: 'A sound effect on every graphic, popup and transition (pops, whooshes, ticks, thuds), always under your voice, with Rising Pulse as the music bed when you want music.',
      sk: D() + [10, 16, 22, 28, 34, 40, 46, 52, 58, 64, 70, 76].map((x, k) => R(x, 140 - [6, 10, 4, 14, 8, 12, 5, 16, 7, 11, 4, 9][k], 3, [6, 10, 4, 14, 8, 12, 5, 16, 7, 11, 4, 9][k], k % 3 ? 'wh' : 'a', 1)).join('') },
    { code: 'PM19', name: 'Framework triangle',
      what: 'A three-corner diagram in a glass panel above your head: the edges draw on, then each corner lights up in its own colour with a label as you name it (Brand, Viral, Sales). Comes back complete on the recap line.',
      sk: D() + R(6, 10, 78, 46, 'd', 5, 'opacity=".55"') + P('M30 46 L60 46 L45 18 Z', 'sw', 'fill="none"') + O(30, 46, 3, 'a') + O(60, 46, 3, 'c3') + O(45, 18, 3, 'g') + T(26, 50, 'Brand', 5, 'a', 'serif', 'end') + T(64, 50, 'Viral', 5, 'c3', 'serif', 'start') + T(49, 19, 'Sales', 5, 'g', 'serif', 'start') },
    { code: 'PM20', name: 'Neon breakdown',
      what: 'Your real room drops into darkness while you stay bright. Wide glowing white and red caps sit on your chest, and neon label boxes light up one at a time above your head.',
      sk: D() + R(8, 14, 34, 24, 'd', 2) + R(48, 14, 34, 24, 'a', 2, 'opacity=".7"') + T(45, 128, 'GLOW CAPS', 9, 'wh', 'sans', 'middle') },
    { code: 'PM21', name: 'Zeph Style',
      what: 'Natural colour, clean white captions that fade in word by word, and one glowing italic keyword per line. A few huge-caps moments, dark notification cards, drawn crash scenes and quick b-roll, over a calm music bed.',
      sk: D() + R(10, 14, 70, 14, 'd', 4) + T(45, 112, 'clean words', 8, 'wh', 'sans', 'middle') + T(45, 126, 'glow', 13, 'wh', 'serif', 'middle') },
    { code: 'PM22', name: 'Billionaire Mechanic Style',
      what: 'Black grid stage on top where a picture draws itself as he talks, the speaker raised in a card below with his head over the edge, then long full-frame holds with see-through glass cards at arm height. White sans title with an italic serif second line, red bar for the punch line, red register banner.',
      sk: D() + T(45, 24, 'The Money', 10, 'wh', 'heavy') + R(18, 29, 54, 13, 'x', 1) + T(45, 39, 'They Need', 10, 'wh', 'serif') + R(12, 52, 30, 26, 'm2', 4) + R(48, 52, 30, 26, 'x', 4) },
  ];

  window.STYLES.cats.unshift({
    id: 'PM',
    name: 'Pamtech house styles',
    blurb: 'Your own approved looks from past edits. Mix them with any code below.',
    items: items.map(({ code, name, what }) => ({ code, name, what })),
  });
  Object.assign(window.SKETCH, Object.fromEntries(items.map(i => [i.code, i.sk])));
})();
