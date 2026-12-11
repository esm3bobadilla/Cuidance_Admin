'use client';

// Live > Cuidance App (PR #34): a toggle between the real, public Cuidance app in the phone
// frame ("Live app", the default) and the PR #33 sample screens ("Update preview", where a
// proposed update's headline shows). LiveScreen holds the choice, so "View preview" in Update
// history can switch to Update preview.
// The live app loads only while its view is open. Admin Web sends it nothing: it's the team's
// public GitHub Pages build in a frame, and the frame can't reach Admin Web.

import { useEffect, useRef, useState } from 'react';
import { appViewCopy as copy, liveAppUrl, liveAppViewport, type AppView } from '../../../shared/content/live-app-screens';
import { ButtonLink } from '../../components/ui/Button';
import { CuIcon } from '../../components/ui/CuIcon';
import { AppPreview } from './AppPreview';
import styles from './appPreview.module.css';

type AppViewsProps = { idPrefix: string; view: AppView; onView: (view: AppView) => void; headline?: string; large?: boolean };

export function AppViews({ idPrefix, view, onView, headline, large = false }: AppViewsProps) {
  return (
    <div className={styles.views}>
      <div role="group" aria-label={copy.toggleLabel} className={styles.viewToggle}>
        {(['live', 'update'] as const).map((v) => (
          <button key={v} type="button" id={`${idPrefix}-view-${v}`} className={styles.viewButton} aria-pressed={view === v} onClick={() => onView(v)}>
            {view === v && <span aria-hidden="true">✓ </span>}
            <span className={styles.viewIcon}>
              <CuIcon name={v === 'live' ? 'live' : 'phone'} size={16} />
            </span>{' '}
            {copy.views[v]}
          </button>
        ))}
      </div>
      {view === 'live' ? <LiveApp large={large} /> : <AppPreview idPrefix={idPrefix} headline={headline} large={large} />}
    </div>
  );
}

function LiveApp({ large }: { large: boolean }) {
  // The frame draws the app at its own 390 x 844 size and scales it to the screen's width
  const screen = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / liveAppViewport.width);
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <div className={large ? `${styles.wrap} ${styles.wrapLarge}` : styles.wrap}>
      <p className={`${styles.label} ${styles.labelLive}`}>
        <CuIcon name="alert" size={16} /> {copy.liveLabel}
      </p>
      <figure className={styles.phone}>
        <div ref={screen} className={styles.screen}>
          <iframe
            src={liveAppUrl}
            title={copy.frameTitle}
            className={styles.liveFrame}
            width={liveAppViewport.width}
            height={liveAppViewport.height}
            style={{ transform: `scale(${scale})` }}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer"
          />
        </div>
      </figure>
      <div className={styles.liveActions}>
        <ButtonLink href={liveAppUrl} target="_blank" rel="noopener noreferrer">
          <CuIcon name="web" size={16} /> {copy.openNewTab} <span className="visually-hidden">{copy.openNewTabHidden}</span>
        </ButtonLink>
        <p className={styles.liveNote}>{copy.newTabNote}</p>
      </div>
    </div>
  );
}
