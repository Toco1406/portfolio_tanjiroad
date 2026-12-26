import { useEffect, useRef } from 'react';
import styles from './MobileMenu.module.css';

interface Props {
  links: { label: string; href: string }[];
}

export default function MobileMenu({ links }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  // Ferme le menu si l'écran passe en largeur desktop
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const onChange = () => {
      if (desktop.matches) close();
    };

    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <button
        className={`${styles.iconButton} ${styles.openButton}`}
        type="button"
        aria-label="Ouvrir le menu"
        aria-haspopup="dialog"
        onClick={open}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <dialog ref={dialogRef} className={styles.dialog} aria-label="Menu">
        <div className={styles.top}>
          <button className={styles.iconButton} type="button" aria-label="Fermer le menu" onClick={close}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav aria-label="Navigation principale">
          <ul className={styles.list}>
            {links.map(({ label, href }) => (
              <li key={href}>
                <a href={href} onClick={close}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
