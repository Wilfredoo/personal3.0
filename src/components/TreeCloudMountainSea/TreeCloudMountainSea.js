import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Page, TopNav, Title, Subtitle, VideoFrame, Section, SectionTitle, Text, InfoList,
  PINK, MUTED, LINE,
} from '../PinkMountain/ui';

const texts = {
  EN: {
    title: 'Tree Cloud Mountain Sea',
    subtitle: 'A tactical game designed for both blind and sighted players.',
    storyTitle: 'Story',
    storyP1: 'What if a game could be designed for both blind and sighted players alike?',
    storyP2:
      "A game of chess with a blind man in Budapest inspired me to create this game. Once it's ready, it will be playable by blind-only groups, sighted-only groups, and mixed blind and sighted groups.",
    keyInfoTitle: 'Key Information',
    playersLabel: 'Players',
    players: '2 to 6',
    playtimeLabel: 'Playtime',
    playtime: '~15 minutes',
    hookLabel: 'Core hook',
    hookText: "Everyone sees all scoring rules, but doesn't know which rule the others have.",
  },
  DE: {
    title: 'Baum Berg Wolke Meer',
    subtitle: 'Ein taktisches Spiel, entwickelt fuer blinde und sehende Spieler.',
    storyTitle: 'Geschichte',
    storyP1: 'Was waere, wenn ein Spiel sowohl fuer blinde als auch fuer sehende Menschen gemacht werden koennte?',
    storyP2:
      'Eine Schachpartie mit einem blinden Mann in Budapest hat mich dazu inspiriert, dieses Spiel zu entwickeln. Sobald es fertig ist, wird es in rein blinden Gruppen, rein sehenden Gruppen und in gemischten Gruppen spielbar sein.',
    keyInfoTitle: 'Eckdaten',
    playersLabel: 'Spieler',
    players: '2 bis 6',
    playtimeLabel: 'Spieldauer',
    playtime: '~15 Minuten',
    hookLabel: 'Grundidee',
    hookText: 'Alle sehen alle Wertungsregeln, aber niemand weiss, welche Regel die anderen haben.',
  },
  PT: {
    title: 'Árvore Mar Montanha Nuvem',
    subtitle: 'Um jogo tático desenvolvido para jogadores cegos e videntes.',
    storyTitle: 'História',
    storyP1: 'E se um jogo pudesse ser desenhado tanto para cegos como para videntes?',
    storyP2:
      'Uma partida de xadrez com um homem cego em Budapeste inspirou-me a criar este jogo. Quando estiver pronto, poderá ser jogado por grupos de cegos, grupos de videntes ou grupos mistos.',
    keyInfoTitle: 'Informações',
    playersLabel: 'Jogadores',
    players: '2 a 6',
    playtimeLabel: 'Duração',
    playtime: '~15 minutos',
    hookLabel: 'Ideia central',
    hookText: 'Todos veem todas as regras de pontuação, mas ninguém sabe qual regra os outros têm.',
  },
};

const LangTabs = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 24px;
`;

const LangTab = styled.button`
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid ${({ $active }) => ($active ? PINK : LINE)};
  background: ${({ $active }) => ($active ? PINK : 'transparent')};
  color: ${({ $active }) => ($active ? '#fff' : MUTED)};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s;
  &:hover { border-color: ${PINK}; }
`;

const TreeCloudMountainSea = () => {
  const [language, setLanguage] = useState('EN');
  const t = texts[language];

  return (
    <Page>
      <TopNav>
        <a href="/board-games">← Board games</a>
        <span aria-hidden="true">·</span>
        <a href="/">Home</a>
      </TopNav>

      <Title>{t.title}</Title>
      <Subtitle>{t.subtitle}</Subtitle>

      <LangTabs>
        {['EN', 'DE', 'PT'].map((code) => (
          <LangTab key={code} type="button" $active={language === code} onClick={() => setLanguage(code)}>
            {code}
          </LangTab>
        ))}
      </LangTabs>

      <VideoFrame>
        <iframe
          src="https://www.youtube.com/embed/6y1j--KYPbE"
          title="Tree Cloud Mountain Sea"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </VideoFrame>

      <Section>
        <SectionTitle>{t.storyTitle}</SectionTitle>
        <Text>{t.storyP1}</Text>
        <Text>{t.storyP2}</Text>
      </Section>

      <Section>
        <SectionTitle>{t.keyInfoTitle}</SectionTitle>
        <InfoList>
          <dt>{t.playersLabel}</dt><dd>{t.players}</dd>
          <dt>{t.playtimeLabel}</dt><dd>{t.playtime}</dd>
          <dt>{t.hookLabel}</dt><dd>{t.hookText}</dd>
        </InfoList>
      </Section>
    </Page>
  );
};

export default TreeCloudMountainSea;
