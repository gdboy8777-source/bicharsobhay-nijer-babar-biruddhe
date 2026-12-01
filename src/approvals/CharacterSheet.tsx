import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Character } from '../characters/Character';
import { CharacterId } from '../characters/Character';
import { FONT_FAMILY, PLAQUE_DARK, CAPTION_TEXT, TITLE_RED, PLAQUE_BORDER } from '../style/tokens';
import { Expr, Mouth, Facing, ArmPose } from '../characters/parts';

const SheetTitle: React.FC<{ text: string; sub: string }> = ({ text, sub }) => (
  <div style={{
    fontFamily: FONT_FAMILY, fontWeight: 800, fontSize: 64, color: TITLE_RED,
    background: PLAQUE_DARK, border: `4px solid ${PLAQUE_BORDER}`, borderRadius: 18,
    padding: '14px 44px', display: 'inline-block',
  }}>
    {text}
    <span style={{ fontSize: 34, color: CAPTION_TEXT, fontWeight: 600, marginLeft: 24 }}>{sub}</span>
  </div>
);

const Cell: React.FC<{
  id: CharacterId; label: string; note: string;
  expr?: Expr; mouth?: Mouth; facing?: Facing; arms?: ArmPose; scale?: number;
}> = ({ id, label, note, expr = 'neutral', mouth = 'closed', facing = 'right', arms = 'idle', scale = 1 }) => (
  <div style={{
    width: 456, height: 560, background: '#E8DFC8', border: '4px solid #3A2A1E', borderRadius: 14,
    position: 'relative', overflow: 'hidden',
  }}>
    <div style={{
      position: 'absolute', bottom: 64, left: 0, right: 0, textAlign: 'center',
      fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 34, color: '#3A2A1E',
    }}>
      {label}
    </div>
    <div style={{
      position: 'absolute', bottom: 10, left: 12, right: 12, textAlign: 'center',
      fontFamily: FONT_FAMILY, fontWeight: 400, fontSize: 22, color: '#6A5A48',
    }}>
      {note}
    </div>
    <div style={{ position: 'absolute', bottom: 84, left: 20, right: 20, height: 3, background: '#3A2A1E33' }} />
    {/* SVG character */}
    <svg style={{ position: 'absolute', left: 0, top: 0 }} width={456} height={476}>
      <line x1={30} y1={476} x2={426} y2={476} stroke="#3A2A1E" strokeOpacity={0.25} strokeWidth={2} />
      <Character id={id} x={228} y={476} scale={scale} expr={expr} mouth={mouth} facing={facing} arms={arms} />
    </svg>
  </div>
);

const ExprStrip: React.FC<{ id: CharacterId; label: string }> = ({ id, label }) => {
  const combos: { expr: Expr; mouth: Mouth; tag: string }[] = [
    { expr: 'neutral', mouth: 'closed', tag: 'নিঃশব্দ' },
    { expr: 'neutral', mouth: 'open', tag: 'কথা বলছে' },
    { expr: 'angry', mouth: 'open', tag: 'রাগ' },
    { expr: 'sad', mouth: 'frown', tag: 'দুঃখ' },
    { expr: 'shock', mouth: 'oh', tag: 'বিস্ময়' },
    { expr: 'worry', mouth: 'closed', tag: 'দুশ্চিন্তা' },
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18 }}>
      <div style={{
        fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 30, color: '#3A2A1E',
        width: 190, textAlign: 'right', paddingBottom: 12,
      }}>
        {label}
      </div>
      {combos.map((c, i) => (
        <div key={i} style={{
          width: 210, height: 330, background: '#E0D6BC', border: '3px solid #3A2A1E', borderRadius: 12, position: 'relative',
        }}>
          <div style={{
            position: 'absolute', bottom: 8, left: 0, right: 0, textAlign: 'center',
            fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 600, color: '#6A5A48',
          }}>{c.tag}</div>
          <svg style={{ position: 'absolute', left: 0, top: 0 }} width={210} height={298}>
            <Character id={id} x={105} y={298} scale={0.62} expr={c.expr} mouth={c.mouth} facing="right" arms="idle" />
          </svg>
        </div>
      ))}
    </div>
  );
};

export const CharacterSheet: React.FC = () => {
  const chars: { id: CharacterId; label: string; note: string; scale?: number }[] = [
    { id: 'majid_present', label: 'মজিদ আলী (বর্তমান)', note: 'পাকা বয়স · পাঞ্জাবি olive · টাক মাথা, সাদা পাশের চুল, কপালে ভাঁজ', scale: 1.0 },
    { id: 'majid_young', label: 'তরুণ মজিদ', note: 'ফ্ল্যাশব্যাক · কালো সাধারণ চুল', scale: 1.0 },
    { id: 'nila_14', label: 'নীলা (১৪)', note: 'center-part + বল-বেণী · teal/cream সালোয়ার-কামিজ', scale: 1.12 },
    { id: 'nila_present', label: 'নীলা (বর্তমান)', note: 'মারুন/teal · ক্রিম ওড়না · লম্বা বেণী', scale: 1.0 },
    { id: 'kuddus', label: 'কুদ্দুস মিয়া', note: 'ধূসর পাশের চুল, গোঁফ · ফ্যাকাশে পাঞ্জাবি', scale: 1.0 },
    { id: 'rowshan', label: 'রওশন বেগম', note: 'ধূসর scarf মুখ ঘিরে · মারুন/ক্রিম', scale: 1.0 },
    { id: 'amena', label: 'আমেনা বেগম', note: 'ক্রিম scarf · rust/olive', scale: 1.0 },
    { id: 'shahin', label: 'শাহিন', note: 'কালো curly চুল · navy শার্ট', scale: 1.0 },
    { id: 'shafik', label: 'শফিক', note: 'সাধারণ চুল · navy শার্ট', scale: 1.0 },
    { id: 'jaalal', label: 'জালাল মাস্টার', note: 'সাদা দাড়ি + গোল চশমা · ক্রিম পাঞ্জাবি', scale: 1.0 },
    { id: 'amin', label: 'আমিন', note: 'গোঁফ · slate শার্ট · নকশা/মাপ হাতে', scale: 1.0 },
    { id: 'nila_daughter', label: 'নীলার মেয়ে (৬–৮)', note: 'ছোট head · mustard পোশাক', scale: 1.5 },
  ];
  return (
    <AbsoluteFill style={{ background: '#DED4BC', padding: '40px 30px' }}>
      <div style={{ textAlign: 'center', marginBottom: 26 }}>
        <SheetTitle text="চরিত্র ডিজাইন প্যাক" sub="Character design pack — approval gate" />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
        {chars.map((c) => <Cell key={c.id} {...c} />)}
      </div>
      <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center' }}>
        <ExprStrip id="majid_present" label="মজিদ আলী — অভিব্যক্তি" />
        <ExprStrip id="nila_present" label="নীলা — অভিব্যক্তি" />
      </div>
    </AbsoluteFill>
  );
};
