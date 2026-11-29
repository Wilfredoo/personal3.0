import React from 'react';
import {
  Page, TopNav, Title, Subtitle, Media, Section, SectionTitle, Text, InfoList,
} from '../PinkMountain/ui';
import humbiverseMainImage from '../../assets/images/humbiverse_main.jpg';

const HumbiverseSellSheet = () => (
  <Page>
    <TopNav>
      <a href="/board-games">← Board games</a>
      <span aria-hidden="true">·</span>
      <a href="/">Home</a>
    </TopNav>

    <Title>The Humbiverse</Title>
    <Subtitle>Push your creativity to the limit by creating unexpected connections across The Humbiverse.</Subtitle>

    <Media>
      <img src={humbiverseMainImage} alt="The Humbiverse prototype" />
    </Media>

    <Section>
      <SectionTitle>Story</SectionTitle>
      <Text>
        Loving Codenames and Dixit, and having played them hundreds of times, I wanted to create a game that challenged
        me even more. This is the result.
      </Text>
      <Text>
        Art by <a href="https://www.theoddlittleworld.com/" target="_blank" rel="noreferrer noopener">Ashbee Wong</a>.
      </Text>
    </Section>

    <Section>
      <SectionTitle>Key Information</SectionTitle>
      <InfoList>
        <dt>Players</dt><dd>3 to 10</dd>
        <dt>Playtime</dt><dd>20 minutes</dd>
        <dt>Genre</dt><dd>Party, creative writing, clue-guessing</dd>
      </InfoList>
    </Section>

    <Section>
      <SectionTitle>Game Overview</SectionTitle>
      <Text>
        The Humbiverse is a party game of misdirection, deduction and creative writing. Players craft short dialogue
        lines that must fit both a shared sentence and a quirky two-character scene. When all dialogues are revealed,
        the group tries to figure out where in The Humbiverse each exchange took place. Your goal is to be clear enough
        to convince most players, but ambiguous enough to fool at least one.
      </Text>
    </Section>
  </Page>
);

export default HumbiverseSellSheet;
