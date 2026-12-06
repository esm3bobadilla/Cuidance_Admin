'use client';

import { useState } from 'react';
import { demoModeCopy as copy } from '../../../shared/content/demo-mode';
import { resetDemo } from '../../app/_data/demoStore';
import { Dialog } from '../overlay/Dialog';
import { Button } from '../ui/Button';
import { CuIcon } from '../ui/CuIcon';
import styles from './EnvironmentNote.module.css';

// PR #32 (Team 03, Dec 6, 2026): the one place Admin Web says it is a demo. It sits in the
// sidebar above the Team member card, with Reset demo data as a small secondary action
// (asks for confirmation first; the result is announced). The rail shows the icon only.
export function EnvironmentNote({ compact = false }: { compact?: boolean }) {
  const [confirming, setConfirming] = useState(false);
  const [status, setStatus] = useState('');

  if (compact) {
    return (
      <p className={styles.compact} title={copy.label}>
        <CuIcon name="live" size={16} color="var(--color-shell-ink-muted)" />
        <span className="visually-hidden">{copy.label}</span>
      </p>
    );
  }

  return (
    <section className={styles.note} aria-label={copy.label}>
      <p className={styles.label}>
        <CuIcon name="live" size={14} color="var(--color-shell-ink-muted)" />
        {copy.label}
      </p>
      <button type="button" className={styles.reset} onClick={() => setConfirming(true)} aria-haspopup="dialog">
        {copy.reset}
      </button>
      <p role="status" className={styles.status}>
        {status}
      </p>
      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        tone="alert"
        title={copy.resetDialog.title}
        actions={
          <>
            <Button onClick={() => setConfirming(false)}>{copy.resetDialog.cancel}</Button>
            <Button
              variant="primary"
              onClick={() => {
                setConfirming(false);
                setStatus(resetDemo() ? copy.resetDone : copy.resetFailed);
              }}
            >
              {copy.resetDialog.confirm}
            </Button>
          </>
        }
      >
        <p>{copy.resetDialog.body}</p>
      </Dialog>
    </section>
  );
}
