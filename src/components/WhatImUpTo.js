import React from 'react';
import { Text, TextContainer } from './styles';

const WhatImUpTo = () => (
  <TextContainer style={{ marginTop: 'clamp(20px, 10vh, 120px)' }}>
<Text>
I’m currently developing the script for <a href="/healingisforgetting">Healing Is Forgetting</a>.
</Text>
<Text style={{ marginTop: '1.6em' }}>
Also making <a href="/boardgames">board games</a>.
</Text>
  </TextContainer>
);

export default WhatImUpTo;
