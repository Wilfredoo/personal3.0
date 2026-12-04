// Shared look for the Pink Mountain Games pages (board games list + game pages).
// Minimal: white page, near-black text, one pink accent.
import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';

export const PINK = '#e5468a';
export const PINK_SOFT = '#fdeef4';
export const INK = '#1a1a1a';
export const MUTED = '#8c8c8c';
export const LINE = '#f0e3e9';

const PageBackground = createGlobalStyle`
  body { background: #fff; margin: 0; }
  html[lang='ko'] body { word-break: keep-all; }
`;

const Shell = styled.main`
  max-width: 720px;
  margin: 0 auto;
  padding: 56px 24px 110px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', sans-serif;
  color: ${INK};
  border-top: 4px solid ${PINK};
`;

export const Page = ({ children }) => (
  <>
    <PageBackground />
    <Shell>{children}</Shell>
  </>
);

export const TopNav = styled.nav`
  margin-bottom: 56px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;

  a { color: ${MUTED}; text-decoration: none; transition: color 0.2s; }
  a:hover { color: ${PINK}; }
  span { margin: 0 10px; color: ${LINE}; }
`;

export const Title = styled.h1`
  margin: 0;
  font-size: clamp(2.2rem, 7vw, 3.4rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.02;
`;

export const Subtitle = styled.p`
  margin: 16px 0 0;
  font-size: 1.08rem;
  line-height: 1.6;
  color: #555;
  max-width: 560px;
`;

export const Media = styled.div`
  margin: 40px 0 8px;
  border-radius: 14px;
  overflow: hidden;
  background: ${PINK_SOFT};

  img { display: block; width: 100%; height: auto; }
`;

export const VideoFrame = styled(Media)`
  position: relative;
  aspect-ratio: 16 / 9;
  background: #000;

  iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
`;

export const Section = styled.section`
  margin-top: 48px;
`;

// Same heading for every section (Story, Key information, …).
export const SectionTitle = styled.h2`
  margin: 0 0 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid ${LINE};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${PINK};
`;

export const Text = styled.p`
  margin: 0 0 14px;
  font-size: 1rem;
  line-height: 1.75;
  color: #333;

  a { color: ${PINK}; text-decoration: none; border-bottom: 1px solid currentColor; }
`;

export const InfoList = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 10px 24px;
  font-size: 1rem;
  line-height: 1.6;

  dt { color: ${MUTED}; }
  dd { margin: 0; color: #333; }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 2px;
    dd { margin-bottom: 10px; }
  }
`;

/* ─── Language switch ───────────────────────────────────────── */

export const LANGUAGES = [
  ['EN', 'English'],
  ['DE', 'Deutsch'],
  ['PT', 'Português'],
  ['KO', '한국어'],
  ['JA', '日本語'],
];
const HTML_LANG = { EN: 'en', DE: 'de', PT: 'pt', KO: 'ko', JA: 'ja' };
const LANG_KEY = 'pmg-lang';

// The language comes from ?lang=xx in the address first, then from the last
// choice on this device, then from the browser's language, else English.
export function useLanguage() {
  const [lang, setLang] = React.useState(() => {
    try {
      const fromUrl = (new URLSearchParams(window.location.search).get('lang') || '').toUpperCase();
      if (HTML_LANG[fromUrl]) return fromUrl;
    } catch (_) { /* ignore */ }
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && HTML_LANG[saved]) return saved;
    } catch (_) { /* storage unavailable */ }
    // First visit: use the browser's language if we have it (e.g. Korean in Korea).
    try {
      const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
      for (const pref of prefs) {
        const code = (pref || '').slice(0, 2).toUpperCase();
        if (HTML_LANG[code]) return code;
      }
    } catch (_) { /* ignore */ }
    return 'EN';
  });

  React.useEffect(() => {
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) { /* ignore */ }
    // Keep the address in step, so sharing or copying the link keeps the language.
    try {
      const url = new URL(window.location.href);
      if (lang === 'EN') url.searchParams.delete('lang');
      else url.searchParams.set('lang', lang.toLowerCase());
      window.history.replaceState(window.history.state, '', url);
    } catch (_) { /* ignore */ }
    const prev = document.documentElement.lang;
    document.documentElement.lang = HTML_LANG[lang];
    return () => { document.documentElement.lang = prev; };
  }, [lang]);

  return [lang, setLang];
}

export const NavRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 56px;

  nav { margin-bottom: 0; padding-top: 7px; }
`;

const SwitchWrap = styled.div`
  position: relative;
  flex-shrink: 0;
`;

const SwitchButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px 6px 10px;
  border: 1px solid ${LINE};
  border-radius: 999px;
  background: #fff;
  color: ${INK};
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;

  svg { color: ${PINK}; }
  .caret { font-size: 9px; color: ${MUTED}; }
  &:hover, &[aria-expanded='true'] { border-color: ${PINK}; }
`;

const Menu = styled.ul`
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  z-index: 50;
  min-width: 160px;
  margin: 0;
  padding: 6px;
  list-style: none;
  background: #fff;
  border: 1px solid ${LINE};
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(229, 70, 138, 0.12);

  button {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 9px 12px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: ${INK};
    font: inherit;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
  }
  button:hover { background: ${PINK_SOFT}; }
  button[aria-checked='true'] { color: ${PINK}; font-weight: 700; }
`;

const Globe = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export function LanguageSwitch({ lang, onChange }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('touchstart', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('touchstart', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = LANGUAGES.find(([code]) => code === lang);

  return (
    <SwitchWrap ref={ref}>
      <SwitchButton
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change language"
        onClick={() => setOpen((o) => !o)}
      >
        <Globe />
        {current ? current[1] : lang}
        <span className="caret">▼</span>
      </SwitchButton>
      {open && (
        <Menu role="menu">
          {LANGUAGES.map(([code, name]) => (
            <li key={code}>
              <button
                type="button"
                role="menuitemradio"
                aria-checked={code === lang}
                onClick={() => { onChange(code); setOpen(false); }}
              >
                {name}
                {code === lang && <span aria-hidden="true">✓</span>}
              </button>
            </li>
          ))}
        </Menu>
      )}
    </SwitchWrap>
  );
}

// Adds the current language to a link inside this site.
export function withLang(href, lang) {
  if (!href.startsWith('/') || lang === 'EN') return href;
  return `${href}${href.includes('?') ? '&' : '?'}lang=${lang.toLowerCase()}`;
}
