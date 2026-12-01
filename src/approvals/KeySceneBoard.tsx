import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  TribunalCourtyard_G, HomeExterior_G, KuddusLand_G, NightLand_G, SpotlightFrame_G, Kitchen_G,
} from '../environments/Backgrounds';
import { Character } from '../characters/Character';
import { SpeechBubbleSVG, TitleCardSVG, NightOverlaySVG, SpotlightOverlaySVG, VignetteSVG } from '../ui/Overlay';
import { FONT_FAMILY, PLAQUE_DARK, CAPTION_TEXT, TITLE_RED, OUTLINE, PLAQUE_BORDER } from '../style/tokens';

const SheetTitle: React.FC<{ text: string; sub: string }> = ({ text, sub }) => (
  <div style={{
    fontFamily: FONT_FAMILY, fontWeight: 800, fontSize: 60, color: TITLE_RED,
    background: PLAQUE_DARK, border: `4px solid ${PLAQUE_BORDER}`, borderRadius: 18,
    padding: '14px 44px', display: 'inline-block',
  }}>
    {text}
    <span style={{ fontSize: 32, color: CAPTION_TEXT, fontWeight: 600, marginLeft: 22 }}>{sub}</span>
  </div>
);

const BASE_Y = 950;

const SceneCell: React.FC<{ n: string; title: string; cue: string; children: React.ReactNode }> = ({ n, title, cue, children }) => (
  <div style={{ width: 908 }}>
    <div style={{
      width: 908, height: 511, overflow: 'hidden', border: `4px solid ${OUTLINE}`, borderRadius: 12,
      background: '#fff', position: 'relative',
    }}>
      <svg style={{ position: 'absolute', left: 0, top: 0 }} width={908} height={511} viewBox="0 0 1920 1080">
        {children}
      </svg>
      <div style={{
        position: 'absolute', top: 10, left: 10, background: '#201010E6', color: '#F5F2EA',
        fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 22, borderRadius: 8, padding: '4px 14px',
      }}>{n}</div>
    </div>
    <div style={{ fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 27, color: '#3A2A1E', marginTop: 6 }}>
      {title}
    </div>
    <div style={{ fontFamily: FONT_FAMILY, fontWeight: 400, fontSize: 22, color: '#6A5A48', marginBottom: 18 }}>
      {cue}
    </div>
  </div>
);

export const KeySceneBoard: React.FC = () => (
  <AbsoluteFill style={{ background: '#DED4BC', padding: '30px 20px' }}>
    <div style={{ textAlign: 'center', marginBottom: 20 }}>
      <SheetTitle text="মূল দৃশ্য বোর্ড" sub="Key-scene board — approval gate" />
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px 24px', justifyContent: 'center' }}>

      <SceneCell n="KS-1" title="সালিশে মজিদের দাবি" cue="«আমি কারও জমি দখল করি নাই…» — Majid lip-sync, bubble pop-in">
        <TribunalCourtyard_G />
        <Character id="majid_present" x={720} y={BASE_Y} scale={1.05} expr="angry" mouth="open" facing="right" arms="gesture" />
        <Character id="kuddus" x={1340} y={BASE_Y} scale={1.02} expr="worry" facing="left" arms="front" />
        <SpeechBubbleSVG text="আমি কারও জমি দখল করি নাই। জমির মাপ যেটা, সেই হিসাবেই আমি আছি।" x={-440} y={430} width={640} tailX={550} tailH={40} />
        <VignetteSVG />
      </SceneCell>

      <SceneCell n="KS-2" title="কুদ্দুস ধার দেন" cue="«ভাবির চিকিৎসা আগে করেন…» — টাকা টেবিলে">
        <HomeExterior_G />
        {/* table + money stack */}
        <rect x={830} y={700} width={300} height={30} rx={6} fill="#B08A5A" stroke={OUTLINE} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={870 + i * 56} y={684 - i * 3} width={52} height={16} rx={3} fill="#8FA06A" stroke={OUTLINE} strokeWidth={3} />
        ))}
        <Character id="kuddus" x={560} y={BASE_Y} scale={1.0} expr="calm" facing="right" arms="gesture" />
        <Character id="majid_young" x={1220} y={BASE_Y} scale={1.0} expr="sad" facing="left" arms="idle" />
        <SpeechBubbleSVG text="মজিদ ভাই, ভাবির চিকিৎসা আগে করেন। সময় পাইলে দিয়েন।" x={-360} y={420} width={560} tailX={470} tailH={40} />
        <VignetteSVG />
      </SceneCell>

      <SceneCell n="KS-3" title="রাতের জমিতে খুঁটি তোলা" cue="হারিকেনের আলো · নীলা প্রশ্ন করে, বাবার ধমক">
        <NightLand_G />
        <circle cx={760} cy={640} r={110} fill="#F0C060" opacity={0.15} />
        <path d="M 734 614 Q 760 590 786 614 L 786 666 Q 760 690 734 666 Z" fill="#F0C060" stroke={OUTLINE} strokeWidth={4} opacity={0.95} />
        <rect x={740} y={596} width={40} height={18} rx={5} fill="#D9A441" stroke={OUTLINE} strokeWidth={4} />
        <line x1={1150} y1={640} x2={1150} y2={905} stroke="#8A7A5A" strokeWidth={16} strokeLinecap="round" />
        <ellipse cx={1150} cy={918} rx={40} ry={12} fill="#3A2A1E55" />
        <Character id="majid_young" x={1050} y={BASE_Y} scale={1.02} expr="angry" mouth="closed" facing="left" arms="front" />
        <Character id="nila_14" x={640} y={BASE_Y} scale={1.05} expr="worry" facing="right" arms="front" />
        <NightOverlaySVG />
      </SceneCell>

      <SceneCell n="KS-4" title="নীলার সাক্ষ্য" cue="«চৌদ্দ বছর আগে এক রাতে আব্বা আমাকে হারিকেন নিয়ে…»">
        <TribunalCourtyard_G />
        <Character id="nila_present" x={860} y={BASE_Y} scale={1.04} expr="neutral" mouth="open" facing="right" arms="front" />
        <Character id="majid_present" x={1380} y={BASE_Y} scale={0.98} expr="worry" facing="left" arms="idle" />
        <Character id="jaalal" x={420} y={BASE_Y} scale={0.94} expr="calm" facing="right" arms="idle" />
        <SpeechBubbleSVG text="আব্বা পুরোনো বাঁশের খুঁটিটা তুলছিলেন… পরে কয়েক হাত দূরে আবার পুঁতে দেন।" x={-340} y={400} width={680} tailX={590} tailH={40} />
        <VignetteSVG />
      </SceneCell>

      <SceneCell n="KS-5" title="স্বীকারোক্তি — স্পটলাইট ইনসার্ট" cue="«সত্তর হাজার টাকা আমি নিছিলাম… নিজের মনে হিসাব কইরা নিছি।»">
        <SpotlightFrame_G />
        <Character id="majid_present" x={960} y={1010} scale={1.12} expr="sad" mouth="open" facing="right" arms="idle" />
        <SpotlightOverlaySVG />
      </SceneCell>

      <SceneCell n="KS-6" title="মায়ের স্বীকারোক্তি — রান্নাঘর" cue="«তোর আব্বা আমাকে বাঁচাইতে গিয়া ধার নিছিল…»">
        <Kitchen_G />
        <Character id="amena" x={700} y={BASE_Y} scale={1.02} expr="sad" mouth="open" facing="right" arms="front" />
        <Character id="nila_present" x={1240} y={BASE_Y} scale={1.0} expr="worry" facing="left" arms="idle" />
        <SpeechBubbleSVG text="তোর আব্বা আমাকে বাঁচাইতে গিয়া ধার নিছিল।" x={-240} y={430} width={520} tailX={430} tailH={40} />
        <VignetteSVG />
      </SceneCell>

      <SceneCell n="KS-7" title="শেষ দৃশ্য — নাতনির প্রশ্ন" cue="«দাদু, এই খুঁটিগুলা লাল সুতা দিয়া বাঁধছ কেন?»">
        <KuddusLand_G showSurveyStake />
        <Character id="majid_present" x={900} y={BASE_Y} scale={1.06} expr="calm" mouth="closed" facing="left" arms="front" />
        <Character id="nila_daughter" x={1290} y={BASE_Y} scale={1.15} expr="neutral" facing="left" arms="idle" />
        <SpeechBubbleSVG text="দাদু, এই খুঁটিগুলা লাল সুতা দিয়া বাঁধছ কেন?" x={680} y={420} width={560} tailX={90} tailH={40} />
        <VignetteSVG />
      </SceneCell>

      <SceneCell n="KS-8" title="মেইন টাইটেল কার্ড" cue="Hard cut in → 3–5s hold → hard cut out">
        <TitleCardSVG text="বিচারসভায় নিজের বাবার বিরুদ্ধে দাঁড়াল মেয়ে" sub="একটি পারিবারিক গল্প" variant="yellow" />
      </SceneCell>
    </div>
  </AbsoluteFill>
);
