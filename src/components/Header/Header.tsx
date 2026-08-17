import { Moon, Sun } from 'lucide-react';
import { SwissJourneyLogo } from '../../graphics/SwissJourneyLogo';
import { useTheme } from '../../hooks/useTheme';
import styles from './Header.module.css';

export function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <SwissJourneyLogo className={styles.logo} size={48} />
        <div>
          <div className={styles.wordmark}>Swiss Journey</div>
          <div className={styles.tagline}>Two continents, one seamless journey.</div>
        </div>
      </div>
      <div className={styles.themeToggle} role="group" aria-label="Color theme">
        <button
          type="button"
          className={theme === 'light' ? styles.active : undefined}
          aria-pressed={theme === 'light'}
          onClick={() => setTheme('light')}
        >
          <Sun size={17} strokeWidth={2.2} /> Light
        </button>
        <button
          type="button"
          className={theme === 'dark' ? styles.active : undefined}
          aria-pressed={theme === 'dark'}
          onClick={() => setTheme('dark')}
        >
          <Moon size={16} strokeWidth={2} /> Dark
        </button>
      </div>
    </header>
  );
}
