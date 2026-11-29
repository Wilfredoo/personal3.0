import React from 'react';
import styled from 'styled-components';
import { Page, TopNav, Title, Subtitle, PINK, MUTED, LINE, INK } from './PinkMountain/ui';

const games = [
  {
    href: 'https://www.ayakucho.com',
    title: 'Ayakucho',
    years: '2023 – now',
    status: 'Funded on Kickstarter · First print run coming soon',
    external: true,
  },
  {
    href: '/treecloudmountainsea',
    title: 'Tree Cloud Mountain Sea',
    years: '2026 – now',
    status: 'In active playtesting',
  },
  {
    href: '/humbiverse',
    title: 'The Humbiverse',
    years: '2026 – now',
    status: 'Creating the component art · Playtesting',
  },
  {
    href: 'https://boardgamegeek.com/boardgame/342455/bamberg',
    title: 'Bamberg',
    years: '2022',
    status: 'Published · License sold',
    external: true,
  },
];

const Intro = styled(Subtitle)`
  a {
    color: ${PINK};
    text-decoration: none;
    border-bottom: 1px solid currentColor;
    white-space: nowrap;
  }
`;

const List = styled.div`
  margin-top: 56px;
  border-top: 1px solid ${LINE};
`;

const Game = styled.a`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 26px 0;
  border-bottom: 1px solid ${LINE};
  color: inherit;
  text-decoration: none;

  &:hover h2, &:hover .arrow { color: ${PINK}; }
  &:hover .arrow { transform: translateX(5px); }
`;

const GameText = styled.div`
  flex: 1;
  min-width: 0;

  h2 {
    margin: 0;
    font-size: clamp(1.4rem, 4vw, 1.9rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    color: ${INK};
    transition: color 0.2s;
  }
`;

const Meta = styled.p`
  margin: 8px 0 0;
  font-size: 0.92rem;
  line-height: 1.5;
  color: ${MUTED};

  .years {
    display: inline-block;
    margin-right: 10px;
    padding: 2px 8px;
    border-radius: 999px;
    background: #fdeef4;
    color: ${PINK};
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.04em;
  }
`;

const Arrow = styled.span`
  font-size: 1.3rem;
  color: #ccc;
  flex-shrink: 0;
  transition: transform 0.25s, color 0.2s;
`;

function BoardGames() {
  return (
    <Page>
      <TopNav>
        <a href="/">← Home</a>
      </TopNav>

      <Title>Board Games</Title>
      <Intro>
        I’m the game designer behind Pink Mountain Games, where I develop and publish my games.{' '}
        <a href="https://www.instagram.com/pinkmountaingame/" target="_blank" rel="noreferrer noopener">
          Follow on Instagram ↗
        </a>
      </Intro>

      <List>
        {games.map((game) => (
          <Game
            key={game.href}
            href={game.href}
            {...(game.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
          >
            <GameText>
              <h2>{game.title}</h2>
              <Meta>
                <span className="years">{game.years}</span>
                {game.status}
              </Meta>
            </GameText>
            <Arrow className="arrow">{game.external ? '↗' : '→'}</Arrow>
          </Game>
        ))}
      </List>
    </Page>
  );
}

export default BoardGames;
