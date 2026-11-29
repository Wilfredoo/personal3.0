import React from 'react';
import {
  Page, TopNav, NavRow, Title, Subtitle, VideoFrame, Section, SectionTitle, Text, InfoList,
  LanguageSwitch, useLanguage, withLang,
} from '../PinkMountain/ui';

const texts = {
  EN: {
    back: 'Board games',
    home: 'Home',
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
    back: 'Brettspiele',
    home: 'Startseite',
    title: 'Baum Berg Wolke Meer',
    subtitle: 'Ein taktisches Spiel, entwickelt für blinde und sehende Spieler.',
    storyTitle: 'Geschichte',
    storyP1: 'Was wäre, wenn ein Spiel sowohl für blinde als auch für sehende Menschen gemacht werden könnte?',
    storyP2:
      'Eine Schachpartie mit einem blinden Mann in Budapest hat mich dazu inspiriert, dieses Spiel zu entwickeln. Sobald es fertig ist, wird es in rein blinden Gruppen, rein sehenden Gruppen und in gemischten Gruppen spielbar sein.',
    keyInfoTitle: 'Eckdaten',
    playersLabel: 'Spieler',
    players: '2 bis 6',
    playtimeLabel: 'Spieldauer',
    playtime: '~15 Minuten',
    hookLabel: 'Grundidee',
    hookText: 'Alle sehen alle Wertungsregeln, aber niemand weiß, welche Regel die anderen haben.',
  },
  PT: {
    back: 'Jogos de tabuleiro',
    home: 'Início',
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
  KO: {
    back: '보드게임',
    home: '홈',
    title: '나무 구름 산 바다',
    subtitle: '시각장애인과 비장애인 플레이어 모두를 위해 디자인된 전략 게임.',
    storyTitle: '이야기',
    storyP1: '시각장애인과 비장애인이 똑같이 즐길 수 있는 게임을 만들 수 있다면 어떨까요?',
    storyP2:
      '부다페스트에서 한 시각장애인 남성과 둔 체스 한 판이 이 게임의 영감이 되었습니다. 완성되면 시각장애인끼리, 비장애인끼리, 그리고 함께 섞인 그룹 모두가 플레이할 수 있습니다.',
    keyInfoTitle: '주요 정보',
    playersLabel: '인원',
    players: '2–6명',
    playtimeLabel: '플레이 시간',
    playtime: '약 15분',
    hookLabel: '핵심 아이디어',
    hookText: '모두가 모든 점수 규칙을 볼 수 있지만, 다른 사람이 어떤 규칙을 가졌는지는 모릅니다.',
  },
  JA: {
    back: 'ボードゲーム',
    home: 'ホーム',
    title: '木・雲・山・海',
    subtitle: '目の見えるプレイヤーにも見えないプレイヤーにも向けてデザインされた戦術ゲーム。',
    storyTitle: 'ストーリー',
    storyP1: 'もし、目の見えない人と見える人が同じように楽しめるゲームを作れたら？',
    storyP2:
      'ブダペストで目の見えない男性とチェスを指したことが、このゲームを作るきっかけになりました。完成すれば、目の見えない人だけのグループ、見える人だけのグループ、そして両方が混ざったグループで遊べるようになります。',
    keyInfoTitle: '基本情報',
    playersLabel: 'プレイ人数',
    players: '2〜6人',
    playtimeLabel: 'プレイ時間',
    playtime: '約15分',
    hookLabel: '核となるアイデア',
    hookText: '全員がすべての得点ルールを見られますが、他のプレイヤーがどのルールを持っているかは分かりません。',
  },
};

const TreeCloudMountainSea = () => {
  const [lang, setLang] = useLanguage();
  const t = texts[lang];

  return (
    <Page>
      <NavRow>
        <TopNav>
          <a href={withLang('/board-games', lang)}>← {t.back}</a>
          <span aria-hidden="true">·</span>
          <a href="/">{t.home}</a>
        </TopNav>
        <LanguageSwitch lang={lang} onChange={setLang} />
      </NavRow>

      <Title>{t.title}</Title>
      <Subtitle>{t.subtitle}</Subtitle>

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
