// Returns the client-only pet services (prices etc.) when the right password
// is sent. The password lives in the Netlify env var PETS_CLIENT_PASSWORD, and
// this content is never shipped in the public site bundle.
const crypto = require('crypto');

const services = {
  note: 'Available from mid-2027, after my training. Reward-based methods only. No punishment tools.',
  items: [
    {
      title: 'First-aid-trained sitting',
      status: 'Coming soon',
      price: '+€5 per day on top of the sitting rate, or a flat +€15 for stays under 3 days',
      what: 'A sitter with IMDT K9 First Aid training, who knows the signs of an emergency and what to do first. I bring a basic first-aid kit and keep your vet’s details with me.',
      goodFor: 'Puppies, senior dogs, dogs on medication, and owners who’d like extra peace of mind.',
      fine: 'I act quickly and call your vet. I don’t diagnose or treat.',
    },
    {
      title: 'Manners practice',
      status: 'Coming soon',
      price: '€12 per 30-minute session, or €50 for 5 sessions',
      what: 'Gentle, reward-based practice of lead walking and recall with your own dog. You get a short note after each session so you can keep practising at home.',
      goodFor: 'Friendly dogs that just need some polish.',
      fine: 'Not for aggression, serious fear or separation problems. For those I’ll refer you to a qualified trainer.',
    },
  ],
  faq: [
    ['Can I book these now?', 'Not yet. Write to me and I’ll let you know as soon as they’re available.'],
    ['Do you use corrections, prong or shock collars?', 'No. Reward-based methods only.'],
    ['Can I combine both?', 'Yes. Manners practice sessions can be added to any sit.'],
  ],
};

const same = (a, b) => {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
};

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  const expected = process.env.PETS_CLIENT_PASSWORD;
  if (!expected) return { statusCode: 503, body: 'Not configured' };

  let password = '';
  try {
    password = JSON.parse(event.body || '{}').password || '';
  } catch (_) {
    return { statusCode: 400, body: 'Bad Request' };
  }

  if (!same(password.trim(), expected)) {
    // Small delay to slow down guessing.
    await new Promise((r) => setTimeout(r, 800));
    return { statusCode: 401, body: 'Wrong password' };
  }

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    body: JSON.stringify(services),
  };
};
