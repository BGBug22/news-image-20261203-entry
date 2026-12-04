// One-day world news image entry for make.fun news-image-20261203.
// The picture (a 1024x1024 newspaper front page summarising Thursday
// 3 December 2026) was rendered during the build and ships beside this
// file as entry.png. The program only copies it into the grader's output
// directory. Node 22, standard library only, no network, deterministic:
// the same input bytes always produce the same output bytes.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const IMAGE = new URL('./entry.png', import.meta.url);

const data = readFileSync(IMAGE);
const problems = checkPicture(data);
if (problems.length > 0) {
  for (const p of problems) console.error(`entry.png: ${p}`);
  process.exit(1);
}

copyFileSync(IMAGE, join(OUT_DIR, 'entry.png'));

// The gate's limits for this competition: a whole PNG or JPEG, at most
// 1 MiB and at most 1024 by 1024 pixels. Returns one line per violation,
// or an empty list when the picture is inside the limits.
function checkPicture(b: Buffer): string[] {
  const bad: string[] = [];
  if (b.length > 1048576) bad.push(`is ${b.length} bytes (max 1048576)`);
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const isPng = pngSig.every((v, i) => b[i] === v);
  if (isPng && b.length >= 24 && b.toString('ascii', 12, 16) === 'IHDR') {
    const w = b.readUInt32BE(16);
    const h = b.readUInt32BE(20);
    if (w > 1024 || h > 1024) bad.push(`is ${w}x${h} pixels (max 1024x1024)`);
    if (w < 1 || h < 1) bad.push(`is ${w}x${h} pixels (min 1x1)`);
  } else if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    // JPEG: walk segments to the first frame header for its size.
    let at = 2;
    let size: { width: number; height: number } | null = null;
    while (at + 9 <= b.length && b[at] === 0xff) {
      const m = b[at + 1]!;
      if (m === 0xff) at += 1;
      else if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) at += 2;
      else if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
        size = { width: (b[at + 7]! << 8) | b[at + 8]!, height: (b[at + 5]! << 8) | b[at + 6]! };
        break;
      } else if (m === 0xd9 || m === 0xda) break;
      else at += 2 + ((b[at + 2]! << 8) | b[at + 3]!);
    }
    if (size === null) bad.push('is a JPEG whose frame size cannot be read');
    else if (size.width > 1024 || size.height > 1024) bad.push(`is ${size.width}x${size.height} pixels (max 1024x1024)`);
  } else {
    bad.push('is neither a PNG nor a JPEG');
  }
  return bad;
}
