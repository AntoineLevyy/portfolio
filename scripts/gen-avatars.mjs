#!/usr/bin/env node
// Generate the four city avatars from a reference photo with OpenAI gpt-image-1.
//   OPENAI_API_KEY=... node scripts/gen-avatars.mjs [cityId ...]
// Writes public/images/avatars/<city>.png (transparent) plus numbered takes in research/avatars/.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const KEY = process.env.OPENAI_API_KEY;
if (!KEY) {
  console.error('OPENAI_API_KEY missing');
  process.exit(1);
}

const PHOTO = 'research/profile-small.jpg';
const TAKES = Number(process.env.TAKES || 2);

const STYLE = `Turn the man in this photo into an illustrated mascot version of himself.
Keep him clearly recognisable: short dark textured hair, blue-grey eyes, full short dark beard, broad warm smile.
Style: polished editorial character illustration, soft flat shading with a little grain, clean confident linework, warm natural skin.
Colour: mostly ivory #F3EFE6 and near-black #151719 clothing tones, with one ember-orange #EF472A accent item. No other saturated colours.
Pose: he is PEEKING IN FROM THE RIGHT EDGE of the frame. Only his head, shoulders and one arm are visible, his body is cut off by the right edge of the image, he leans in to the left with a cheeky curious smile, looking toward the left side of the frame. Head in the upper middle of the frame.
Fully transparent background. No scenery, no text, no logos, no border, no drop shadow on the background.`;

const CITIES = {
  paris: 'Paris outfit: a navy and ivory striped marinière top and an ember-orange beret tilted on his head. His visible hand holds a small espresso cup.',
  'royal-holloway': 'English university student outfit: a navy crew-neck jumper over a white collar and a knitted striped university scarf in ivory and ember-orange. His visible hand holds a maths textbook.',
  london: 'London outfit: a camel trench coat with the collar up over a dark jumper. His visible hand holds a black umbrella resting on his shoulder; tiny raindrops on the umbrella.',
  'san-francisco': 'San Francisco at night: a dark hoodie, hood down. His visible hand holds an open laptop whose screen glow lights his face in cool blue-white, with a small ember-orange sticker on the laptop lid. Night-time lighting on the character only.',
};

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(CITIES);
mkdirSync('public/images/avatars', { recursive: true });
mkdirSync('research/avatars', { recursive: true });

const photo = readFileSync(PHOTO);

for (const id of ids) {
  const form = new FormData();
  form.append('model', 'gpt-image-1');
  form.append('image', new Blob([photo], { type: 'image/jpeg' }), 'photo.jpg');
  form.append('prompt', `${STYLE}\n\n${CITIES[id]}`);
  form.append('size', '1024x1536');
  form.append('background', 'transparent');
  form.append('output_format', 'png');
  form.append('quality', 'high');
  form.append('input_fidelity', 'high');
  form.append('n', String(TAKES));

  process.stdout.write(`${id}: generating ${TAKES}... `);
  const res = await fetch('https://api.openai.com/v1/images/edits', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}` },
    body: form,
  });
  const json = await res.json();
  if (!res.ok) {
    console.error(`\n${id}: ${res.status} ${JSON.stringify(json.error || json)}`);
    continue;
  }
  json.data.forEach((d, i) => {
    writeFileSync(`research/avatars/${id}-${i + 1}.png`, Buffer.from(d.b64_json, 'base64'));
  });
  writeFileSync(`public/images/avatars/${id}.png`, Buffer.from(json.data[0].b64_json, 'base64'));
  console.log('done');
}
