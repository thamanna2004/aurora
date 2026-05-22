import React, { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../hooks/prefersReducedMotion';
import AuroraLogo from '../brand/AuroraLogo';

const STORAGE_KEY = 'aurora_campaign_seen';

/**
 * One-time per session campaign curtain — fashion-campaign first beat (~1.6s).
 */
export default function CampaignIntro({ onComplete, skip = false }) {
  const [phase, setPhase] = useState(skip ? 'done' : 'hold');

  useEffect(() => {
    if (skip || prefersReducedMotion()) {
      onComplete?.();
      return;
    }

    const t1 = setTimeout(() => setPhase('reveal'), 900);
    const t2 = setTimeout(() => setPhase('exit'), 1500);
    const t3 = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, '1');
      setPhase('done');
      onComplete?.();
    }, 2100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [skip, onComplete]);

  if (phase === 'done' || skip) return null;

  return (
    <div
      className={`campaign-intro ${phase === 'exit' ? 'campaign-intro--exit' : ''} ${phase === 'reveal' ? 'campaign-intro--reveal' : ''}`}
      aria-hidden={phase === 'exit'}
      role="presentation"
    >
      <div className="campaign-intro__panel campaign-intro__panel--top" />
      <div className="campaign-intro__panel campaign-intro__panel--bottom" />
      <div className="campaign-intro__center">
        <AuroraLogo size="intro" priority className="campaign-intro__logo mx-auto" />
        <p className="campaign-intro__season type-display-sm">Independent Luxury — SS26</p>
      </div>
    </div>
  );
}

export function hasSeenCampaignIntro() {
  if (typeof window === 'undefined') return true;
  return (
    sessionStorage.getItem(STORAGE_KEY) === '1' || prefersReducedMotion()
  );
}
