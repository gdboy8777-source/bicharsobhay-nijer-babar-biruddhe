// Deterministic segment render helper — used by final-render.yml
// Usage: node scripts/render-segment.js <segmentIndex> <totalSegments>
const { execSync } = require('child_process');

const idx = parseInt(process.argv[2] || '0', 10);
const total = parseInt(process.argv[3] || '6', 10);

const timing = require('../production/shot_timing.json');
const FPS = timing.fps || 30;
const totalFrames = timing.totalFrames;
const per = Math.ceil(totalFrames / total);
const from = idx * per;
const to = Math.min(totalFrames - 1, (idx + 1) * per - 1);
if (from > to) {
  console.log(`segment ${idx}: empty`);
  process.exit(0);
}
console.log(`segment ${idx}: frames ${from}-${to}`);
execSync(
  `npx remotion render StoryAnimation out/segment_${idx}.mp4 --codec=h264 --frame-start=${from} --frame-end=${to + 1} --log=error`,
  { stdio: 'inherit' }
);
