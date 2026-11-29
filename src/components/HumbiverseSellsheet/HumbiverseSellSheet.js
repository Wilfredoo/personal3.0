import React from 'react';
import {
  Page, TopNav, NavRow, Title, Subtitle, Media, Section, SectionTitle, Text, InfoList,
  LanguageSwitch, useLanguage, withLang,
} from '../PinkMountain/ui';
import humbiverseMainImage from '../../assets/images/humbiverse_main.jpg';

const ARTIST = (
  <a href="https://www.theoddlittleworld.com/" target="_blank" rel="noreferrer noopener">Ashbee Wong</a>
);

const texts = {
  EN: {
    back: 'Board games',
    home: 'Home',
    subtitle: 'Push your creativity to the limit by creating unexpected connections across The Humbiverse.',
    storyTitle: 'Story',
    story:
      'Loving Codenames and Dixit, and having played them hundreds of times, I wanted to create a game that challenged me even more. This is the result.',
    art: <>Art by {ARTIST}.</>,
    keyInfoTitle: 'Key Information',
    playersLabel: 'Players',
    players: '2 to 6',
    playtimeLabel: 'Playtime',
    playtime: '20 minutes',
    genreLabel: 'Genre',
    genre: 'Party, creative writing, clue-guessing',
    overviewTitle: 'Game Overview',
    overview:
      'The Humbiverse is a party game of misdirection, deduction and creative writing. Players craft short dialogue lines that must fit both a shared sentence and a quirky two-character scene. When all dialogues are revealed, the group tries to figure out where in The Humbiverse each exchange took place. Your goal is to be clear enough to convince most players, but ambiguous enough to fool at least one.',
  },
  DE: {
    back: 'Brettspiele',
    home: 'Startseite',
    subtitle: 'Bring deine Kreativität an ihre Grenzen, indem du unerwartete Verbindungen quer durch The Humbiverse knüpfst.',
    storyTitle: 'Geschichte',
    story:
      'Ich liebe Codenames und Dixit und habe sie hunderte Male gespielt. Deshalb wollte ich ein Spiel entwickeln, das mich noch mehr herausfordert. Das ist das Ergebnis.',
    art: <>Illustrationen von {ARTIST}.</>,
    keyInfoTitle: 'Eckdaten',
    playersLabel: 'Spieler',
    players: '2 bis 6',
    playtimeLabel: 'Spieldauer',
    playtime: '20 Minuten',
    genreLabel: 'Genre',
    genre: 'Partyspiel, kreatives Schreiben, Hinweise erraten',
    overviewTitle: 'Spielübersicht',
    overview:
      'The Humbiverse ist ein Partyspiel aus Irreführung, Deduktion und kreativem Schreiben. Alle schreiben kurze Dialogzeilen, die sowohl zu einem gemeinsamen Satz als auch zu einer skurrilen Szene mit zwei Figuren passen müssen. Sobald alle Dialoge aufgedeckt sind, versucht die Gruppe herauszufinden, wo in The Humbiverse jeder Wortwechsel stattgefunden hat. Dein Ziel: klar genug sein, um die meisten zu überzeugen, aber mehrdeutig genug, um mindestens eine Person zu täuschen.',
  },
  PT: {
    back: 'Jogos de tabuleiro',
    home: 'Início',
    subtitle: 'Leva a tua criatividade ao limite criando ligações inesperadas por todo o The Humbiverse.',
    storyTitle: 'História',
    story:
      'Adoro Codenames e Dixit e já os joguei centenas de vezes, por isso quis criar um jogo que me desafiasse ainda mais. Este é o resultado.',
    art: <>Arte de {ARTIST}.</>,
    keyInfoTitle: 'Informações',
    playersLabel: 'Jogadores',
    players: '2 a 6',
    playtimeLabel: 'Duração',
    playtime: '20 minutos',
    genreLabel: 'Género',
    genre: 'Party game, escrita criativa, adivinhação de pistas',
    overviewTitle: 'Visão Geral',
    overview:
      'The Humbiverse é um party game de despiste, dedução e escrita criativa. Os jogadores escrevem falas curtas que têm de encaixar tanto numa frase comum como numa cena peculiar com duas personagens. Quando todos os diálogos são revelados, o grupo tenta descobrir em que parte do The Humbiverse aconteceu cada conversa. O objetivo é ser claro o suficiente para convencer a maioria, mas ambíguo o suficiente para enganar pelo menos um jogador.',
  },
  KO: {
    back: '보드게임',
    home: '홈',
    subtitle: 'The Humbiverse 곳곳에서 예상치 못한 연결고리를 만들며 창의력을 한계까지 끌어올려 보세요.',
    storyTitle: '이야기',
    story:
      '코드네임과 딕싯을 정말 좋아해서 수백 번 플레이했고, 저를 더 도전하게 만드는 게임을 만들고 싶었습니다. 그 결과가 바로 이 게임입니다.',
    art: <>일러스트: {ARTIST}</>,
    keyInfoTitle: '주요 정보',
    playersLabel: '인원',
    players: '2–6명',
    playtimeLabel: '플레이 시간',
    playtime: '20분',
    genreLabel: '장르',
    genre: '파티, 창작 글쓰기, 단서 추리',
    overviewTitle: '게임 개요',
    overview:
      'The Humbiverse는 속임수, 추리, 창작 글쓰기가 어우러진 파티 게임입니다. 플레이어는 모두에게 주어진 공통 문장과 독특한 두 인물의 장면에 동시에 어울리는 짧은 대사를 씁니다. 모든 대사가 공개되면, 각 대화가 The Humbiverse의 어디에서 일어났는지 다 함께 추리합니다. 대부분을 설득할 만큼 명확하되, 적어도 한 명은 속일 만큼 모호하게 쓰는 것이 목표입니다.',
  },
  JA: {
    back: 'ボードゲーム',
    home: 'ホーム',
    subtitle: 'The Humbiverse のあちこちで思いがけないつながりを生み出し、創造力を限界まで引き出そう。',
    storyTitle: 'ストーリー',
    story:
      'コードネームとディクシットが大好きで、何百回も遊んできました。もっと自分に挑戦できるゲームを作りたくて生まれたのが、このゲームです。',
    art: <>アート：{ARTIST}</>,
    keyInfoTitle: '基本情報',
    playersLabel: 'プレイ人数',
    players: '2〜6人',
    playtimeLabel: 'プレイ時間',
    playtime: '20分',
    genreLabel: 'ジャンル',
    genre: 'パーティー、クリエイティブライティング、ヒント当て',
    overviewTitle: 'ゲーム概要',
    overview:
      'The Humbiverse は、ミスディレクション、推理、クリエイティブライティングを組み合わせたパーティーゲームです。プレイヤーは、全員共通の一文と、ちょっと変わった二人の場面の両方に合う短いセリフを書きます。全員のセリフが公開されたら、それぞれのやり取りが The Humbiverse のどこで起きたのかをみんなで推理します。大半のプレイヤーを納得させるほど明確に、でも少なくとも一人はだませるほど曖昧に書くのが目標です。',
  },
};

const HumbiverseSellSheet = () => {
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

      <Title>The Humbiverse</Title>
      <Subtitle>{t.subtitle}</Subtitle>

      <Media>
        <img src={humbiverseMainImage} alt="The Humbiverse prototype" />
      </Media>

      <Section>
        <SectionTitle>{t.storyTitle}</SectionTitle>
        <Text>{t.story}</Text>
        <Text>{t.art}</Text>
      </Section>

      <Section>
        <SectionTitle>{t.keyInfoTitle}</SectionTitle>
        <InfoList>
          <dt>{t.playersLabel}</dt><dd>{t.players}</dd>
          <dt>{t.playtimeLabel}</dt><dd>{t.playtime}</dd>
          <dt>{t.genreLabel}</dt><dd>{t.genre}</dd>
        </InfoList>
      </Section>

      <Section>
        <SectionTitle>{t.overviewTitle}</SectionTitle>
        <Text>{t.overview}</Text>
      </Section>
    </Page>
  );
};

export default HumbiverseSellSheet;
