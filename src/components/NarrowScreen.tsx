import { getContent, type Locale } from '@/content';
import { control } from '@/styles/controls';
import styles from './narrow-screen.module.css';

const copy = {
  ru: { title: 'Мобильная версия в разработке...', contact: 'Написать в Telegram' },
  en: { title: 'Mobile version in development...', contact: 'Message on Telegram' },
};

export function NarrowScreen({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const telegram = content.contacts.find((item) => item.kind === 'telegram');

  return (
    <main className={styles.screen}>
      <svg className={styles.house} viewBox="0 0 96 104" aria-hidden="true" focusable="false">
        <path d="M12 95h72" stroke="var(--color-border)" strokeWidth="2" />
        {[0, 1, 2].map((floor) => (
          <g key={floor} transform={`translate(26 ${72 - floor * 22})`}>
            <g className={styles.storey}>
              <rect width="44" height="22" fill="var(--color-facade)" />
              <path d="M0 21h44" stroke="var(--color-slab)" strokeWidth="2" />
              <rect x="7" y="5" width="10" height={floor === 0 ? 17 : 12} fill="currentColor" />
              <rect
                x="27"
                y="5"
                width="10"
                height="12"
                fill={floor === 1 ? 'var(--color-lamp)' : 'currentColor'}
              />
            </g>
          </g>
        ))}
        <path className={styles.roof} d="M23 23h50v5H23z" fill="currentColor" />
      </svg>
      <h1>{copy[locale].title}</h1>
      <div className={styles.actions}>
        <a
          className={control('primary', 'primary-m', 'ring-paper')}
          href={content.cv.href}
          download={content.cv.downloadName}
        >
          {content.ui.intro.cvCta}
        </a>
        {telegram && (
          <a className={control('dark', 'ring-paper')} href={telegram.href}>
            {copy[locale].contact}
          </a>
        )}
      </div>
    </main>
  );
}
