import styled, { keyframes } from 'styled-components';

const reveal = keyframes`
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const serif = `'Cormorant Garamond', 'Garamond', 'Georgia', serif`;
const sans = `'DM Sans', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif`;

const ink = '#1d1b18';
const body = '#3a3631';
const muted = '#6b655d'; // 5.8:1 on white, 5.3:1 on the script box
const accent = '#8a6a2e';
const rule = '#ddd6cb';
const paper = '#ffffff';

/* ─── Page shell ─────────────────────────────────────────── */

export const Page = styled.div`
  min-height: 100vh;
  background: ${paper};
  color: ${body};
  font-family: ${sans};
  -webkit-font-smoothing: antialiased;
`;

export const Sheet = styled.main`
  max-width: 820px;
  margin: 0 auto;
  padding: 3rem 2.5rem 3rem;
  animation: ${fadeUp} 0.5s ease-out;

  @media (max-width: 640px) {
    padding: 2rem 1rem 2rem;
  }
`;

/* ─── Header ─────────────────────────────────────────────── */

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  padding-bottom: 1.4rem;
  border-bottom: 1px solid ${rule};

  @media (max-width: 700px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.1rem;
  }
`;

export const Eyebrow = styled.p`
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${accent};
  margin: 0 0 0.5rem;
`;

export const Title = styled.h1`
  font-family: ${serif};
  font-size: clamp(2.4rem, 7vw, 3.4rem);
  font-weight: 500;
  line-height: 1.05;
  color: ${ink};
  margin: 0;

  @media (min-width: 701px) {
    white-space: nowrap;
  }
`;

export const Subtitle = styled.p`
  font-family: ${serif};
  font-style: italic;
  font-weight: 500;
  font-size: 1.35rem;
  color: ${muted};
  margin: 0.35rem 0 0;
`;

export const Meta = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: auto auto;
  column-gap: 0.9rem;
  row-gap: 0.2rem;
  align-items: baseline;
  flex-shrink: 0;

  @media (max-width: 700px) {
    grid-template-columns: 6rem 1fr;
  }
`;

export const MetaRow = styled.div`
  display: contents;
`;

export const MetaLabel = styled.dt`
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${muted};
`;

export const MetaValue = styled.dd`
  margin: 0;
  font-family: ${serif};
  font-size: 1.1rem;
  font-weight: 600;
  font-variant-numeric: lining-nums;
  color: ${ink};
`;

/* ─── Sketch ─────────────────────────────────────────────── */

export const Figure = styled.figure`
  margin: 1.6rem 0 0;
`;

export const SketchButton = styled.button`
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: zoom-in;
`;

export const Sketch = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 2.4 / 1;
  object-fit: cover;
  object-position: center 45%;

  /* Full, uncropped sketch on phones */
  @media (max-width: 640px) {
    aspect-ratio: auto;
    height: auto;
  }
`;

export const Caption = styled.figcaption`
  font-family: ${serif};
  font-style: italic;
  font-size: 0.85rem;
  color: ${muted};
  text-align: right;
  margin-top: 0.3rem;
`;

export const Lightbox = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(20, 18, 16, 0.92);
  cursor: zoom-out;
  animation: ${reveal} 0.2s ease-out;
`;

export const LightboxImage = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  background: #fff;
`;

export const LightboxClose = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  padding: 0.5rem;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  cursor: pointer;

  &:hover { background: rgba(255, 255, 255, 0.25); }
`;

/* ─── Text ───────────────────────────────────────────────── */

export const LookingFor = styled.p`
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${body};
  margin: 1rem 0 0;
  padding: 0.75rem 1rem;
  background: #f6f4ef;
  border-left: 3px solid ${accent};
  border-radius: 0 3px 3px 0;

  strong {
    font-weight: 600;
    color: ${accent};
  }
`;

export const Logline = styled.p`
  font-family: ${serif};
  font-size: clamp(1.3rem, 3.2vw, 1.55rem);
  font-weight: 500;
  line-height: 1.35;
  color: ${ink};
  margin: 0.6rem 0 0;
`;

export const Synopsis = styled.p`
  max-width: 62ch;
  font-size: 0.95rem;
  line-height: 1.75;
  margin: 1.8rem 0 0;

  & + & { margin-top: 1rem; }

  em {
    font-family: ${serif};
    font-size: 1.08em;
  }
`;

/* ─── Status rows ────────────────────────────────────────── */

export const Status = styled.ul`
  list-style: none;
  margin: 2rem 0 0;
  font-variant-numeric: lining-nums;
  padding: 1.1rem 0;
  border-top: 1px solid ${rule};
  border-bottom: 1px solid ${rule};
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem 1.6rem;
  font-size: 0.92rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const StatusItem = styled.li`
  color: ${ink};
  line-height: 1.5;

  a {
    color: ${ink};
    font-family: ${serif};
    font-style: italic;
    font-weight: 500;
    font-size: 1.12em;
    text-decoration: none;
    border-bottom: 1px solid ${rule};
  }

  a:hover { color: ${accent}; border-color: ${accent}; }
`;

export const StatusLabel = styled.span`
  display: block;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${muted};
  margin-bottom: 0.25rem;
`;

/* ─── Bottom row: open to + contact ──────────────────────── */

export const PreviousWork = styled.section`
  margin-top: 1.6rem;
  padding-bottom: 1.2rem;
  border-bottom: 1px solid ${rule};
`;

export const WorkList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.45rem;
`;

export const WorkItem = styled.li`
  font-size: 0.95rem;
  color: ${muted};
  font-variant-numeric: lining-nums;
  overflow-wrap: anywhere;

  a {
    font-family: ${serif};
    font-style: italic;
    font-weight: 500;
    font-size: 1.15em;
    color: ${ink};
    text-decoration: none;
    border-bottom: 1px solid ${rule};
  }

  a:hover { color: ${accent}; border-color: ${accent}; }
`;

export const Label = styled.p`
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${accent};
  margin: 0 0 0.6rem;
`;

export const Contact = styled.div`
  margin-top: 1.4rem;
`;

export const ContactName = styled.p`
  font-family: ${serif};
  font-size: 1.3rem;
  color: ${ink};
  margin: 0;
`;

export const ContactRole = styled.p`
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${muted};
  margin: 0.15rem 0 0.2rem;
`;

export const ContactEmail = styled.a`
  font-size: 0.92rem;
  color: ${muted};
  text-decoration: none;

  &:hover { color: ${accent}; }
`;

/* ─── Script download ────────────────────────────────────── */

export const ScriptBox = styled.section`
  margin-top: 2.6rem;
  scroll-margin-top: 1.5rem;
  padding: 1.6rem;
  background: #f6f6f5;
  border-radius: 4px;

  @media (max-width: 640px) {
    padding: 1.2rem 1rem;
  }
`;

export const ScriptTitle = styled.h2`
  font-family: ${serif};
  font-size: 1.5rem;
  font-weight: 500;
  color: ${ink};
  margin: 0 0 0.3rem;
`;

export const ScriptVersion = styled.p`
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: ${accent};
  margin: 0 0 0.5rem;
`;

export const Updated = styled.span`
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem 0.9rem;
  font-size: 0.78rem;
  color: ${muted};
  margin-top: 0.35rem;
`;

export const JumpLink = styled.a`
  font-weight: 600;
  color: ${accent};
  text-decoration: none;

  &:hover { color: ${ink}; }
`;

export const ScriptActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin: 1rem 0 0;

  @media (max-width: 560px) {
    flex-direction: column;
  }
`;

export const RequestButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.9rem 1.2rem;
  border-radius: 4px;
  font-size: 0.95rem;
  font-weight: 600;
  color: ${ink};
  text-decoration: none;
  box-shadow: inset 0 0 0 1px ${ink};
  background: transparent;

  &:hover { background: ${ink}; color: ${paper}; }
`;

export const PasswordToggle = styled.button`
  display: block;
  margin: 1.1rem 0 0;
  padding: 0;
  background: none;
  border: none;
  font-family: ${sans};
  font-size: 0.85rem;
  color: ${muted};
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;

  &:hover { color: ${ink}; }
`;

export const ScriptForm = styled.form`
  display: flex;
  animation: ${reveal} 0.2s ease-out;
  gap: 0.5rem;
  max-width: 420px;
  margin-top: 0.6rem;

  @media (max-width: 480px) {
    flex-direction: column;
    max-width: none;
  }
`;

export const PasswordWrapper = styled.div`
  position: relative;
  flex: 1;
`;

export const PasswordInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  font-family: ${sans};
  font-size: 0.9rem;
  padding: 0.5rem 2.4rem 0.5rem 0.7rem;
  border: 1px solid ${rule};
  border-radius: 3px;
  background: ${paper};
  color: ${ink};

  &:focus {
    outline: none;
    border-color: ${accent};
  }
`;

export const ToggleButton = styled.button`
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  padding: 0.3rem;
  cursor: pointer;
  color: ${muted};
  display: flex;
`;

export const SampleButton = styled.a`
  flex: 1 1 280px;
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.9rem 1.2rem;
  border-radius: 4px;
  background: ${ink};
  color: ${paper};
  text-decoration: none;
  box-shadow: 0 6px 18px rgba(29, 27, 24, 0.18);
  transition: transform 0.15s ease, background 0.15s ease;

  svg { flex-shrink: 0; }

  &:hover {
    background: ${accent};
    transform: translateY(-1px);
  }

  @media (max-width: 560px) {
    flex: none;
  }
`;

export const SampleText = styled.span`
  display: flex;
  flex-direction: column;
  font-family: ${serif};
  font-size: 1.35rem;
  font-weight: 500;
  line-height: 1.2;
`;

export const SampleHint = styled.span`
  font-family: ${sans};
  font-size: 0.82rem;
  font-weight: 400;
  opacity: 0.85;
  margin-top: 0.25rem;
`;

export const DownloadButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-family: ${sans};
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.5rem 0.9rem;
  border: none;
  border-radius: 3px;
  background: transparent;
  color: ${body};
  box-shadow: inset 0 0 0 1px ${rule};
  cursor: pointer;
  white-space: nowrap;

  &:hover { box-shadow: inset 0 0 0 1px ${ink}; color: ${ink}; }
  &:disabled { opacity: 0.6; cursor: wait; }
`;

export const ErrorMessage = styled.p`
  font-size: 0.88rem;
  color: #a0402f;
  margin: 0.6rem 0 0;
`;

export const Copyright = styled.p`
  font-size: 0.78rem;
  color: ${muted};
  text-align: center;
  margin: 3rem 0 0;
`;
