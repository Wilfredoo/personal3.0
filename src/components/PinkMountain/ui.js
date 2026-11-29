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
