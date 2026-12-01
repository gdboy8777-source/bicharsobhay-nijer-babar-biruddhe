import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  TribunalCourtyard_G, HomeExterior_G, HomeInterior_G, KuddusLand_G, KuddusHome_G,
  TeaShop_G, NilaRoom_G, Kitchen_G, NightLand_G, SpotlightFrame_G,
} from '../environments/Backgrounds';
import { FONT_FAMILY, PLAQUE_DARK, CAPTION_TEXT, TITLE_RED, STROKE, OUTLINE } from '../style/tokens';

const SheetTitle: React.FC<{ text: string; sub: string }> = ({ text, sub }) => (
  <div style={{
    fontFamily: FONT_FAMILY, fontWeight: 800, fontSize: 64, color: TITLE_RED,
    background: PLAQUE_DARK, border: '4px solid #E8D5A8', borderRadius: 18,
    padding: '14px 44px', display: 'inline-block',
  }}>
    {text}
    <span style={{ fontSize: 34, color: CAPTION_TEXT, fontWeight: 600, marginLeft: 24 }}>{sub}</span>
  </div>
);

const EnvCell: React.FC<{ title: string; set: string; children: React.ReactNode }> = ({ title, set, children }) => (
  <div style={{ width: 620, position: 'relative' }}>
    <div style={{
      width: 620, height: 350, overflow: 'hidden', border: `4px solid ${OUTLINE}`, borderRadius: 12,
      background: '#fff', position: 'relative',
    }}>
      <svg style={{ position: 'absolute', left: 0, top: 0 }} width={620} height={350} viewBox="0 0 1920 1080">
        {children}
      </svg>
    </div>
    <div style={{
      fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 28, color: '#3A2A1E',
      marginTop: 8, textAlign: 'center',
    }}>
      {set} — {title}
    </div>
  </div>
);

export const EnvironmentSheet: React.FC = () => (
  <AbsoluteFill style={{ background: '#DED4BC', padding: '36px 24px' }}>
    <div style={{ textAlign: 'center', marginBottom: 22 }}>
      <SheetTitle text="পরিবেশ ডিজাইন প্যাক" sub="Environment design pack — approval gate" />
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, justifyContent: 'center' }}>
      <EnvCell title="সালিশের উঠান (আমগাছ, বেঞ্চ, দর্শক)" set="SET-01"><TribunalCourtyard_G /></EnvCell>
      <EnvCell title="মজিদের বাড়ির সামনে" set="SET-02"><HomeExterior_G /></EnvCell>
      <EnvCell title="অভাবী সংসারের ঘরের ভেতর" set="SET-03"><HomeInterior_G /></EnvCell>
      <EnvCell title="কুদ্দুসের জমি (দিন)" set="SET-04"><KuddusLand_G /></EnvCell>
      <EnvCell title="কুদ্দুসের জমি — জরিপ (লাল সুতা)" set="SET-04b"><KuddusLand_G showSurveyStake /></EnvCell>
      <EnvCell title="কুদ্দুসের বাড়ির ভেতর" set="SET-05"><KuddusHome_G /></EnvCell>
      <EnvCell title="চায়ের দোকান / বাজার" set="SET-06"><TeaShop_G /></EnvCell>
      <EnvCell title="নীলা–শফিকের ঘর" set="SET-07"><NilaRoom_G /></EnvCell>
      <EnvCell title="গ্রামের রান্নাঘর" set="SET-08"><Kitchen_G /></EnvCell>
      <EnvCell title="রাতের জমি (হারিকেনের আলো)" set="SET-09"><NightLand_G /></EnvCell>
      <EnvCell title="আবেগের ইনসার্ট (স্পটলাইট)" set="SET-SP"><SpotlightFrame_G /></EnvCell>
    </div>
  </AbsoluteFill>
);
