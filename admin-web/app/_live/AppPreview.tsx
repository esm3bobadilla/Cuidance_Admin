'use client';

// Live > Cuidance App preview (PR #33): a static, clickable simulation of the app's sample
// screens in a phone frame. Screens, hotspots and copy live in shared/content/live-app-screens.ts.
// Nothing here loads or links to the live app or its backend: the screens are images in this repo.

import { useState, type CSSProperties } from 'react';
import type { StaticImageData } from 'next/image';
import {
  appDetailLinks,
  appPreviewCopy as copy,
  appScreenById,
  appTabs,
  tabHotspotBox,
  type AppScreenFile,
  type AppScreenId,
  type HotspotBox,
} from '../../../shared/content/live-app-screens';
import home from '../../../shared/brand/live/app-screens/MobileApp_Home.png';
import saved from '../../../shared/brand/live/app-screens/MobileApp_Saved.png';
import partners from '../../../shared/brand/live/app-screens/MobileApp_Partners.png';
import result from '../../../shared/brand/live/app-screens/MobileApp_GuidanceResult.png';
import quiz from '../../../shared/brand/live/app-screens/MobileApp_Quiz.png';
import { CuIcon } from '../../components/ui/CuIcon';
import styles from './appPreview.module.css';

const screenArt: Record<AppScreenFile, StaticImageData> = {
  'MobileApp_Home.png': home,
  'MobileApp_Saved.png': saved,
  'MobileApp_Partners.png': partners,
  'MobileApp_GuidanceResult.png': result,
  'MobileApp_Quiz.png': quiz,
};

const place = (b: HotspotBox): CSSProperties => ({ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, height: `${b.height}%` });

export function AppPreview({ idPrefix, headline, large = false }: { idPrefix: string; headline?: string; large?: boolean }) {
  const [current, setCurrent] = useState<AppScreenId>('home');
  // Where a detail screen was opened from, so Back returns there
  const [from, setFrom] = useState<{ screen: AppScreenId; focusId: string } | null>(null);
  const [announce, setAnnounce] = useState('');
  const screen = appScreenById(current);
  const art = screen.file ? screenArt[screen.file] : null;

  const focusSoon = (id: string) => window.setTimeout(() => document.getElementById(id)?.focus(), 30);

  const show = (id: AppScreenId) => {
    setCurrent(id);
    setAnnounce(copy.showing(appScreenById(id).name));
  };
  const open = (id: AppScreenId, focusId: string) => {
    const next = appScreenById(id);
    if (next.kind === 'detail') {
      setFrom({ screen: screen.kind === 'detail' ? (from?.screen ?? 'home') : current, focusId: screen.kind === 'detail' ? (from?.focusId ?? focusId) : focusId });
      show(id);
      // Move to the new screen's Back control, so keyboard users land on the screen
      const back = next.hotspots.find((h) => h.go === 'back');
      focusSoon(back ? `${idPrefix}-${back.id}` : `${idPrefix}-held-back`);
    } else {
      setFrom(null);
      show(id);
    }
  };
  const back = () => {
    const target = from ?? { screen: 'home' as AppScreenId, focusId: `${idPrefix}-tab-home` };
    setFrom(null);
    show(target.screen);
    focusSoon(target.focusId);
  };

  return (
    <div className={large ? `${styles.wrap} ${styles.wrapLarge}` : styles.wrap}>
      <p className={styles.label}>
        <CuIcon name="phone" size={16} /> {copy.label}
      </p>
      <nav className={styles.links} aria-label={copy.linksLabel}>
        <span className={styles.linksTitle} aria-hidden="true">
          {copy.linksLabel}:
        </span>
        <ul>
          {appDetailLinks.map((id) => (
            <li key={id}>
              <button
                type="button"
                id={`${idPrefix}-link-${id}`}
                className={styles.link}
                aria-current={current === id ? 'page' : undefined}
                onClick={() => open(id, `${idPrefix}-link-${id}`)}
              >
                {appScreenById(id).held ? copy.heldLink(appScreenById(id).name) : appScreenById(id).name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <figure className={styles.phone} aria-label={copy.frameLabel(screen.name)}>
        <div className={styles.screen}>
          {art ? (
            <img src={art.src} width={art.width} height={art.height} alt={screen.alt ?? screen.name} className={styles.shot} />
          ) : (
            <div className={styles.held} data-tabbar={screen.tabBar || undefined}>
              <CuIcon name="alert" size={24} />
              <p className={styles.heldTitle}>{copy.heldTitle(screen.name)}</p>
              <p>{screen.held}</p>
              <p>{copy.heldNext}</p>
              {screen.kind === 'detail' && (
                <button type="button" id={`${idPrefix}-held-back`} className={styles.heldBack} onClick={back}>
                  <span aria-hidden="true">‹ </span>
                  {copy.back}
                </button>
              )}
            </div>
          )}

          {/* An update's new headline, shown on a solid panel over Home so it never depends on the image */}
          {headline && current === 'home' && <p className={styles.overlay}>{headline}</p>}

          {screen.hotspots.map((h) => (
            <button
              key={h.id}
              type="button"
              id={`${idPrefix}-${h.id}`}
              className={styles.hotspot}
              style={place(h.box)}
              onClick={() => (h.go === 'back' ? back() : open(h.go, `${idPrefix}-${h.id}`))}
            >
              <span className="visually-hidden">{h.label}</span>
            </button>
          ))}

          {/* A held screen has no image, so it draws the same icon tab bar the screen art shows */}
          {screen.tabBar && !art && <div className={styles.tabBarDrawn} aria-hidden="true" />}
          {screen.tabBar && (
            <div role="group" aria-label={copy.tabBarLabel} className={art ? styles.tabs : `${styles.tabs} ${styles.tabsVisible}`}>
              {appTabs.map((t, i) => {
                const active = screen.activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    id={`${idPrefix}-tab-${t.id}`}
                    className={styles.hotspot}
                    style={place(tabHotspotBox(i))}
                    aria-current={active && screen.kind === 'tab' ? 'page' : undefined}
                    data-open={active || undefined}
                    onClick={() => open(t.id, `${idPrefix}-tab-${t.id}`)}
                  >
                    {art ? (
                      <span className="visually-hidden">{copy.tabLabel(t.label)}</span>
                    ) : (
                      <span className={styles.tabPill}>
                        <CuIcon name={t.icon} size={18} />
                        <span className="visually-hidden">{copy.tabLabel(t.label)}</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </figure>
      <p className="visually-hidden" role="status">
        {announce}
      </p>
    </div>
  );
}
