import React from 'react';
import styled from 'styled-components';
import {
  Page, TopNav, NavRow, Title, Subtitle, LanguageSwitch, useLanguage, withLang, PINK, MUTED, LINE, INK,
} from './PinkMountain/ui';

const texts = {
  EN: {
    home: 'Home',
    title: 'Board Games',
    intro: 'I’m the game designer behind Pink Mountain Games, where I develop and publish my games.',
    follow: 'Follow on Instagram ↗',
    now: 'now',
    tcms: 'Tree Cloud Mountain Sea',
    status: {
      ayakucho: 'Funded on Kickstarter · First print run coming soon',
      tcms: 'In active playtesting',
      humbiverse: 'Creating the component art · Playtesting',
      bamberg: 'Published · License sold',
    },
  },
  DE: {
    home: 'Startseite',
    title: 'Brettspiele',
    intro: 'Ich bin der Spieleautor hinter Pink Mountain Games, wo ich meine Spiele entwickle und veröffentliche.',
    follow: 'Auf Instagram folgen ↗',
    now: 'heute',
    tcms: 'Baum Berg Wolke Meer',
    status: {
      ayakucho: 'Auf Kickstarter finanziert · Erste Auflage bald im Druck',
      tcms: 'Mitten in den Testrunden',
      humbiverse: 'Illustration der Spielmaterialien · Testrunden',
      bamberg: 'Veröffentlicht · Lizenz verkauft',
    },
  },
  PT: {
    home: 'Início',
    title: 'Jogos de Tabuleiro',
    intro: 'Sou o autor de jogos por detrás da Pink Mountain Games, onde desenvolvo e publico os meus jogos.',
    follow: 'Seguir no Instagram ↗',
    now: 'hoje',
    tcms: 'Árvore Mar Montanha Nuvem',
    status: {
      ayakucho: 'Financiado no Kickstarter · Primeira tiragem em breve',
      tcms: 'Em testes ativos',
      humbiverse: 'A criar a arte dos componentes · Em testes',
      bamberg: 'Publicado · Licença vendida',
    },
  },
  KO: {
    home: '홈',
    title: '보드게임',
    intro: '저는 Pink Mountain Games의 게임 디자이너로, 제 게임을 직접 개발하고 출판합니다.',
    follow: '인스타그램 팔로우 ↗',
    now: '현재',
    tcms: '나무 구름 산 바다',
    status: {
      ayakucho: '킥스타터 펀딩 성공 · 곧 첫 생산 시작',
      tcms: '플레이테스트 진행 중',
      humbiverse: '컴포넌트 아트 작업 · 플레이테스트 중',
      bamberg: '출판 완료 · 라이선스 판매',
    },
  },
  JA: {
    home: 'ホーム',
    title: 'ボードゲーム',
    intro: 'Pink Mountain Games のゲームデザイナーとして、自分のゲームを開発・出版しています。',
    follow: 'Instagramをフォロー ↗',
    now: '現在',
    tcms: '木・雲・山・海',
    status: {
      ayakucho: 'Kickstarterで資金調達に成功 · 初版を近日印刷',
      tcms: 'テストプレイ実施中',
      humbiverse: 'コンポーネントアート制作中 · テストプレイ中',
      bamberg: '出版済み · ライセンス売却済み',
    },
  },
};

const games = [
  { id: 'ayakucho', href: 'https://www.ayakucho.com', title: 'Ayakucho', from: 2023, external: true },
  { id: 'tcms', href: '/treecloudmountainsea', from: 2026 },
  { id: 'humbiverse', href: '/humbiverse', title: 'The Humbiverse', from: 2026 },
  {
    id: 'bamberg',
    href: 'https://boardgamegeek.com/boardgame/342455/bamberg',
    title: 'Bamberg',
    year: 2022,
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
  const [lang, setLang] = useLanguage();
  const t = texts[lang];

  return (
    <Page>
      <NavRow>
        <TopNav>
          <a href="/">← {t.home}</a>
        </TopNav>
        <LanguageSwitch lang={lang} onChange={setLang} />
      </NavRow>

      <Title>{t.title}</Title>
      <Intro>
        {t.intro}{' '}
        <a href="https://www.instagram.com/pinkmountaingame/" target="_blank" rel="noreferrer noopener">
          {t.follow}
        </a>
      </Intro>

      <List>
        {games.map((game) => (
          <Game
            key={game.href}
            href={withLang(game.href, lang)}
            {...(game.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
          >
            <GameText>
              <h2>{game.title || t[game.id]}</h2>
              <Meta>
                <span className="years">{game.year || `${game.from} – ${t.now}`}</span>
                {t.status[game.id]}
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
