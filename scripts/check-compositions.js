// Verify composition metadata against locked spec (1920x1080, 30fps, full duration).
const timing = require('../production/shot_timing.json');
const checks = [
  ['fps 30', timing.fps === 30],
  ['width 1920', timing.width === 1920],
  ['height 1080', timing.height === 1080],
  ['totalFrames = ceil(1516.46*30)', timing.totalFrames === 45494],
  ['scenes contiguous', timing.scenes.every((s, i, a) => i === 0 || s.startFrame === a[i - 1].endFrame)],
  ['first scene at 0', timing.scenes[0].startFrame === 0],
  ['last scene ends at total', timing.scenes[timing.scenes.length - 1].endFrame === timing.totalFrames],
];
let ok = true;
for (const [label, pass] of checks) { console.log(`${pass ? 'PASS' : 'FAIL'}: ${label}`); if (!pass) ok = false; }
process.exit(ok ? 0 : 1);
