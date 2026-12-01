// Verify rendered MP4 matches the locked production spec.
const { execSync } = require('child_process');

const file = process.argv[2];
if (!file) { console.error('usage: node scripts/verify-output.js <mp4>'); process.exit(2); }

const out = execSync(`ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,codec_name -show_entries format=duration -of json "${file}"`).toString();
const s = JSON.parse(out).streams[0];
const f = JSON.parse(out).format;

const checks = [
  ['width 1920', s.width === 1920],
  ['height 1080', s.height === 1080],
  ['fps 30', Math.abs(eval(s.r_frame_rate) - 30) < 0.01],
  ['h264', s.codec_name === 'h264'],
  ['duration > 1500s', parseFloat(f.duration) > 1500],
];

let ok = true;
for (const [label, pass] of checks) {
  console.log(`${pass ? 'PASS' : 'FAIL'}: ${label}`);
  if (!pass) ok = false;
}
const a = execSync(`ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of json "${file}"`).toString();
const hasAudio = JSON.parse(a).streams && JSON.parse(a).streams.length > 0;
console.log(`${hasAudio ? 'PASS' : 'FAIL'}: audio stream present`);
if (!hasAudio) ok = false;
process.exit(ok ? 0 : 1);
