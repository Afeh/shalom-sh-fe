import { useEffect, useRef } from 'react';
import { site } from '../content/site';
import { Button } from './Button';
import styles from './PrivacyDialog.module.css';

type PrivacyDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function PrivacyDialog({ open, onClose }: PrivacyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="privacy-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <div className={styles.inner}>
        <h2 id="privacy-title" className={styles.title}>
          {site.privacy.title}
        </h2>
        <p className={styles.intro}>{site.privacy.intro}</p>

        {site.privacy.sections.map((section) => (
          <div key={section.title}>
            <h3 className={styles.sectionTitle}>{section.title}</h3>
            <p className={styles.sectionBody}>{section.body}</p>
          </div>
        ))}

        <div className={styles.closeRow}>
          <Button onClick={onClose}>{site.privacy.close}</Button>
        </div>
      </div>
    </dialog>
  );
}
