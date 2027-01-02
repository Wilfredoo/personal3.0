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
const teal = '#1f5d5a';      // primary colour for actions, 7.4:1 on white
const tealDark = '#174644';
const tealTint = '#eaf3f1';  // script box background

/* ─── Page shell ─────────────────────────────────────────── */

export const Page = styled.div`
  min-height: 100vh;
  background: ${paper};
  color: ${body};
  font-family: ${sans};
  -webkit-font-smoothing: antialiased;
`;

export const Sheet = styled.main`
  max-width: 800px;
  margin: 0 auto;
  padding: 1.75rem 2.5rem 3rem;
  animation: ${fadeUp} 0.5s ease-out;

  @media (max-width: 640px) {
    padding: 1.25rem 1rem 2rem;
  }
`;

/* ─── Header ─────────────────────────────────────────────── */

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.9rem;
  padding-bottom: 1.1rem;
  border-bottom: 1px solid ${rule};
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
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem 2.2rem;

  /* Stacked label / value rows on phones */
  @media (max-width: 640px) {
    display: grid;
    grid-template-columns: 6rem 1fr;
    column-gap: 0.9rem;
    row-gap: 0.2rem;
    align-items: baseline;
  }
`;

export const MetaRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;

  @media (max-width: 640px) {
    display: contents;
  }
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
  margin: 1.2rem 0 0;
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
  height: auto; /* original aspect ratio, uncropped */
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
  background: ${tealTint};
  border-left: 3px solid ${teal};
  border-radius: 0 3px 3px 0;

  strong {
    font-weight: 600;
    color: ${teal};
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
  font-size: 1rem;
  line-height: 1.75;
  margin: 1.8rem 0 0;

  & + & { margin-top: 1rem; }

  em {
    font-family: ${serif};
    font-size: 1.08em;
  }
`;

/* ─── Status rows ────────────────────────────────────────── */

/* ─── Bottom row: open to + contact ──────────────────────── */

/* A section with a top rule; every block shares the same left edge */
export const Block = styled.section`
  margin-top: 2rem;
  padding-top: 1.4rem;
  border-top: 1px solid ${rule};
`;

export const WorkList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.45rem;
`;

export const Program = styled.span`
  color: ${ink};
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

  a:hover { color: ${teal}; border-color: ${teal}; }
`;

export const Label = styled.h2`
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${accent};
  margin: 0 0 0.8rem;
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
  margin: 0.2rem 0 0.3rem;
`;

export const ContactEmail = styled.a`
  font-size: 0.92rem;
  color: ${muted};
  text-decoration: none;

  &:hover { color: ${teal}; }
`;

/* ─── Script download ────────────────────────────────────── */

export const ScriptBox = styled.section`
  margin-top: 2rem;
  scroll-margin-top: 1.5rem;
  padding: 1.6rem;
  background: ${tealTint};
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
  margin: 0;
`;

export const Updated = styled.span`
  grid-column: 1 / -1;
  flex-basis: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem 0.9rem;
  font-size: 0.78rem;
  color: ${muted};
  margin-top: 0.15rem;
`;

export const JumpLink = styled.a`
  font-weight: 600;
  color: ${teal};
  text-decoration: none;

  &:hover { color: ${ink}; }
`;

export const ScriptActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: 1rem;

  @media (max-width: 560px) {
    flex-direction: column;
  }
`;

const buttonBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.85rem 1.3rem;
  border-radius: 4px;
  font-family: ${sans};
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
`;

export const SecondaryButton = styled.button`
  ${buttonBase}
  border: none;
  background: ${paper};
  color: ${teal};
  box-shadow: inset 0 0 0 1.5px ${teal};
  padding-top: 0.55rem;
  padding-bottom: 0.55rem;

  &:hover, &[aria-expanded='true'] { background: ${teal}; color: ${paper}; }
`;

export const ButtonText = styled.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.2;
`;

export const ButtonHint = styled.span`
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.8;
  margin-top: 0.1rem;
`;

export const FullPanel = styled.div`
  margin-top: 1.1rem;
  padding-top: 1.1rem;
  border-top: 1px solid ${rule};
  animation: ${reveal} 0.2s ease-out;
`;

export const OptionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const OptionButton = styled.button`
  font-family: ${sans};
  font-size: 0.88rem;
  font-weight: 600;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  border: 1px solid ${({ $active }) => ($active ? teal : rule)};
  background: ${({ $active }) => ($active ? teal : paper)};
  color: ${({ $active }) => ($active ? paper : body)};
  cursor: pointer;

  &:hover { border-color: ${teal}; }
`;

export const RequestForm = styled.form`
  display: grid;
  gap: 0.35rem;
  max-width: 480px;
  margin-top: 1rem;
  animation: ${reveal} 0.2s ease-out;

  button { justify-self: start; margin-top: 0.5rem; }
`;

export const FieldLabel = styled.label`
  font-size: 0.78rem;
  font-weight: 600;
  color: ${muted};
  margin-top: 0.4rem;
`;

const fieldBase = `
  width: 100%;
  box-sizing: border-box;
  font-family: ${sans};
  font-size: 0.95rem;
  padding: 0.6rem 0.75rem;
  border: 1px solid ${rule};
  border-radius: 3px;
  background: ${paper};
  color: ${ink};

  &:focus { outline: none; border-color: ${teal}; }
`;

export const TextArea = styled.textarea`
  ${fieldBase}
  line-height: 1.5;
  resize: vertical;
`;

export const TextInput = styled.input`
  ${fieldBase}
`;

export const Honeypot = styled.input`
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
`;

export const SentMessage = styled.p`
  font-size: 0.95rem;
  color: ${ink};
  margin: 1rem 0 0;
`;

export const ScriptForm = styled.form`
  display: flex;
  animation: ${reveal} 0.2s ease-out;
  gap: 0.5rem;
  max-width: 420px;
  margin-top: 1rem;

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
    border-color: ${teal};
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
  ${buttonBase}
  background: ${teal};
  color: ${paper};

  &:hover { background: ${tealDark}; }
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
  background: ${teal};
  color: ${paper};
  cursor: pointer;
  white-space: nowrap;

  &:hover { background: ${tealDark}; }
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
