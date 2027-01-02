import React, { useState } from 'react';
import { packs, dogCount, catCount, intro as dogsIntro } from './dogsData';

const SAND = '#e2d0ac';

const photos = [
  { src: '/images/pets/frenchie.jpg', alt: 'Wilfredo lifting up a happy French Bulldog' },
  { src: '/images/pets/road.jpg', alt: 'A Border Collie on a long lead on a country road' },
  { src: '/images/pets/couch.jpg', alt: 'Wilfredo on the sofa with two small dogs asleep on him' },
  { src: '/images/pets/field.jpg', alt: 'A dog running through a green field at dusk' },
  { src: '/images/pets/kitten.jpg', alt: 'Wilfredo holding a sleeping grey kitten' },
  { src: '/images/pets/forest.jpg', alt: 'Wilfredo holding a light-coloured dog in a forest' },
  { src: '/images/pets/selfie.jpg', alt: 'Selfie of Wilfredo with a dog resting its head next to his' },
];

// Taken from verified TrustedHousesitters reviews and one reference.
const reviews = [
  {
    text: 'We especially loved the checklist he kept for the cats’ daily tasks — such a thoughtful touch that showed his commitment to their routine. When we returned home, our cats were relaxed, affectionate, and behaving as if we had never left.',
    who: 'Olivia', where: 'Zürich, Switzerland', when: 'Nov 2025',
  },
  {
    text: 'He was also very considerate during the unusually hot weather in Berlin, making sure our dog avoided walks during the hottest parts of the day.',
    who: 'Peggy & Jansen', where: 'Berlin, Germany', when: 'Jun 2026',
  },
  {
    text: 'I think he’s very reliable and was not afraid to look after our senior dogs who need a lot of attention and in some cases, medication.',
    who: 'Gaby and Bobby', where: 'Queidersbach, Germany', when: 'Oct 2025',
  },
  {
    text: 'Boom was happy and well looked after, and Wilfredo even helped with giving him some medication — which can be tricky for a senior rabbit who doesn’t usually take it.',
    who: 'Amber', where: 'Berlin, Germany', when: 'Dec 2025',
  },
];

const experience = [
  'Big dogs', 'Puppies', 'Senior dogs', 'Anxious and reactive dogs',
  'Leash pullers', 'A dog with Parkinson’s', 'Cats', 'Senior cats',
  'Giving medication', 'Rabbits', 'Goats',
];

const howIWork = [
  ['Routines kept', 'Feeding, walks, meds and house rules exactly as you leave them.'],
  ['A daily care checklist', 'We fill it in together at handover and I tick it off every day, so nothing is missed.'],
  ['An emergency card', 'One copy stays in your home, one stays with me at all times.'],
  ['One update a day', 'With photos, so you know how everyone is doing.'],
  ['Walks with full attention', 'On your dog, not on my phone.'],
];

const courses = [
  {
    title: 'Animal Behaviour and Welfare',
    status: 'In progress',
    org: 'University of Edinburgh and Scotland’s Rural College (SRUC), online',
    text: 'A 7-module course on how animals behave and how to recognise and assess their welfare. It draws on work in farms, vet hospitals, shelters and zoos, and is taught by Edinburgh animal welfare researchers and vets.',
  },
  {
    title: 'K9 First Aid',
    status: 'Planned for 2027',
    org: 'Institute of Modern Dog Trainers (IMDT), live online, 3 hours',
    text: 'Practical first aid for dogs, so I know what to do in an emergency while I’m looking after yours. Attendance certificate.',
  },
  {
    title: '2 Day Career as a Dog Trainer',
    status: 'Booked for 22–23 May 2027',
    org: 'Institute of Modern Dog Trainers (IMDT), in person, Oxfordshire, UK',
    text: 'A 2-day course on reward-based training, how dogs learn, and working with dog owners. Attendance certificate, 10 hours CPD.',
  },
];

// Public teaser only. Prices and details come from the pet-services function
// after the client enters the password.
const upcoming = [
  ['First-aid-trained sitting', 'A sitter who knows the signs of an emergency and what to do first.'],
  ['Manners practice', 'Gentle, reward-based lead walking and recall practice with your dog.'],
];

function ClientServices() {
  const [password, setPassword] = useState('');
  const [data, setData] = useState(null);
  const [state, setState] = useState('idle'); // idle | loading | wrong | error

  const submit = async (e) => {
    e.preventDefault();
    if (!password.trim()) return;
    setState('loading');
    try {
      const res = await fetch('/.netlify/functions/pet-services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.status === 401) { setState('wrong'); return; }
      if (!res.ok) throw new Error(String(res.status));
      setData(await res.json());
      setState('idle');
    } catch (_) {
      setState('error');
    }
  };

  if (data) {
    return (
      <div className="pt-client">
        <p className="pt-p"><strong>{data.note}</strong></p>
        {data.items.map((it) => (
          <div className="pt-course" key={it.title}>
            <div className="pt-course-head">
              <h3 className="pt-course-title">{it.title}</h3>
              <span className="pt-status">{it.status}</span>
            </div>
            <p className="pt-org">{it.price}</p>
            <p>{it.what}</p>
            <p><strong>Good for:</strong> {it.goodFor}</p>
            <p className="pt-small">{it.fine}</p>
          </div>
        ))}
        <h3 className="pt-course-title" style={{ marginTop: 28 }}>Questions</h3>
        <ul className="pt-list">
          {data.faq.map(([q, a]) => <li key={q}><strong>{q}</strong>{a}</li>)}
        </ul>
      </div>
    );
  }

  return (
    <form className="pt-gate" onSubmit={submit}>
      <label className="pt-gate-label" htmlFor="pt-pass">Prices and details for clients</label>
      <div className="pt-gate-row">
        <input
          id="pt-pass"
          type="password"
          autoComplete="current-password"
          placeholder="Password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); if (state !== 'loading') setState('idle'); }}
        />
        <button type="submit" className="pt-cta" disabled={state === 'loading'}>
          {state === 'loading' ? '…' : 'Open'}
        </button>
      </div>
      {state === 'wrong' && <p className="pt-gate-msg">That password isn’t right.</p>}
      {state === 'error' && <p className="pt-gate-msg">Something went wrong. Please try again later.</p>}
      <p className="pt-small">No password? <a href="mailto:inbox@wilfredocasas.com?subject=Pet%20services">Write to me</a> and I’ll send it.</p>
    </form>
  );
}

const plural = (kind, n) => {
  if (n === 1) return `1 ${kind}`;
  return `${n} ${kind === 'gerbil' ? 'gerbils' : `${kind}s`}`;
};

function AnimalRow({ a }) {
  if (a.name) {
    return (
      <div className="pt-row">
        <span className="pt-name">{a.name}</span>
        <span className="pt-meta">
          {a.breed || a.kind}{a.age ? ` / ${a.age}yr` : ''}
        </span>
      </div>
    );
  }
  return (
    <div className="pt-row">
      <span className="pt-name pt-name--count">{a.label || plural(a.kind, a.count || 1)}</span>
    </div>
  );
}

function PetSitting() {
  return (
    <main className="pt-root">
      <style>{`
        html, body { margin: 0; background: #fff; }
        .pt-root {
          max-width: 760px;
          margin: 0 auto;
          padding: 40px 24px 120px;
          color: #000;
          font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
          font-size: 14px;
          line-height: 1.7;
        }
        .pt-root a { color: #000; }
        .pt-back {
          display: inline-block;
          margin-bottom: 32px;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          text-decoration: none;
          border: 2px solid #000;
          padding: 5px 11px;
        }
        .pt-back:hover { background: #000; color: #fff !important; }

        /* Hero */
        .pt-hero {
          display: grid;
          grid-template-columns: 1fr 220px;
          border: 3px solid #000;
          background: ${SAND};
        }
        .pt-hero-text { padding: 28px 28px 24px; }
        .pt-hero-img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          border-left: 3px solid #000;
        }
        .pt-kicker {
          margin: 0 0 10px;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .pt-title {
          margin: 0 0 16px;
          font-size: clamp(2rem, 6vw, 2.8rem);
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: -0.02em;
          line-height: 0.95;
        }
        .pt-lead { margin: 0 0 12px; max-width: 52ch; }
        .pt-cta {
          display: inline-block;
          margin-top: 8px;
          padding: 12px 18px;
          background: #000;
          color: #fff !important;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
        }
        .pt-cta:hover { background: #333; }
        @media (max-width: 620px) {
          .pt-hero { grid-template-columns: 1fr; }
          .pt-hero-img {
            order: -1;
            height: 200px;
            object-fit: contain;
            border-left: 0;
            border-bottom: 3px solid #000;
          }
        }

        /* Stats */
        .pt-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 3px solid #000;
          border-top: 0;
        }
        .pt-stat { padding: 14px 16px; }
        .pt-stat + .pt-stat { border-left: 2px solid #000; }
        .pt-stat-num { display: block; font-size: 1.6rem; font-weight: 800; line-height: 1.1; }
        .pt-stat-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; }

        /* Sections */
        .pt-section { margin-top: 64px; }
        .pt-h2 {
          margin: 0 0 20px;
          padding-bottom: 10px;
          border-bottom: 3px solid #000;
          font-size: 1.15rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }
        .pt-p { margin: 0 0 14px; max-width: 62ch; }

        /* Photos */
        .pt-photos { columns: 3 200px; column-gap: 10px; }
        .pt-photos img {
          display: block;
          width: 100%;
          margin: 0 0 10px;
          border: 2px solid #000;
          break-inside: avoid;
        }

        /* Reviews */
        .pt-reviews { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 620px) { .pt-reviews { grid-template-columns: 1fr; } }
        .pt-review { margin: 0; border: 2px solid #000; padding: 16px 18px; }
        .pt-review p { margin: 0 0 12px; }
        .pt-review footer { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #555; }
        .pt-review footer strong { color: #000; }
        .pt-small { margin: 14px 0 0; font-size: 12px; color: #555; }

        /* Chips */
        .pt-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
        .pt-chips li {
          border: 2px solid #000;
          padding: 4px 10px;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        /* How I work */
        .pt-list { margin: 0; padding: 0; list-style: none; }
        .pt-list li { padding: 12px 0; border-bottom: 1px solid #ccc; }
        .pt-list strong { display: block; text-transform: uppercase; font-size: 13px; letter-spacing: 0.03em; }

        .pt-booked {
          margin-top: 24px;
          padding: 20px 22px;
          background: ${SAND};
          border: 3px solid #000;
        }
        .pt-booked-title { margin: 0 0 6px; font-weight: 800; text-transform: uppercase; }
        .pt-booked p { margin: 0 0 12px; max-width: 58ch; }

        /* Courses */
        .pt-course { padding: 16px 0; border-bottom: 1px solid #ccc; }
        .pt-course:first-of-type { padding-top: 0; }
        .pt-course-head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; align-items: baseline; }
        .pt-course-title { margin: 0; font-size: 1rem; font-weight: 800; text-transform: uppercase; }
        .pt-status {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          background: #000;
          color: #fff;
          padding: 2px 8px;
          white-space: nowrap;
        }
        .pt-org { margin: 4px 0 8px; font-size: 12px; color: #555; }
        .pt-course p:last-child { margin: 0; max-width: 62ch; }

        /* Animals */
        .pt-pack { margin-top: 28px; }
        .pt-pack-place {
          margin: 0;
          display: flex;
          justify-content: space-between;
          gap: 16px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding-bottom: 8px;
          border-bottom: 2px solid #000;
        }
        .pt-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 16px;
          padding: 10px 0;
          border-bottom: 1px solid #ddd;
        }
        .pt-name { font-size: 1rem; font-weight: 800; text-transform: uppercase; }
        .pt-name--count { font-weight: 400; color: #444; }
        .pt-meta { font-size: 12px; text-transform: uppercase; text-align: right; }
        .pt-pack-note { margin: 8px 0 0; font-size: 12px; color: #555; }

        /* Upcoming + gate */
        .pt-upcoming { margin: 0 0 20px; padding: 0; list-style: none; }
        .pt-upcoming li { padding: 12px 0; border-bottom: 1px solid #ccc; }
        .pt-upcoming strong { display: block; text-transform: uppercase; font-size: 13px; letter-spacing: 0.03em; }
        .pt-gate { border: 3px solid #000; padding: 20px 22px; }
        .pt-gate-label { display: block; margin-bottom: 10px; font-weight: 800; text-transform: uppercase; font-size: 13px; }
        .pt-gate-row { display: flex; gap: 10px; flex-wrap: wrap; }
        .pt-gate-row input {
          flex: 1 1 180px;
          min-height: 44px;
          padding: 0 12px;
          border: 2px solid #000;
          font: inherit;
          font-size: 16px;
          border-radius: 0;
        }
        .pt-gate-row .pt-cta { margin-top: 0; border: 0; cursor: pointer; font-family: inherit; }
        .pt-gate-msg { margin: 10px 0 0; color: #b00020; font-size: 12px; }
        .pt-client .pt-course p { margin: 0 0 8px; }

        /* Contact */
        .pt-contact { text-align: left; }
      `}</style>

      <a href="/" className="pt-back">← Back</a>

      <header>
        <div className="pt-hero">
          <div className="pt-hero-text">
            <p className="pt-kicker">Pet sitting · Training in progress</p>
            <h1 className="pt-title">Wilfredo&nbsp;Casas</h1>
            <p className="pt-lead">
              Thanks for stopping by. After two years of looking after dogs, cats and the occasional goat across Europe, I’m studying animal behaviour and welfare and training in dog first aid and reward-based dog training.
            </p>
            <p className="pt-lead">
              I have a lot of fun doing this, and I take it seriously.
            </p>
            <a className="pt-cta" href="mailto:inbox@wilfredocasas.com?subject=Pet%20sitting">Questions? Write to me</a>
          </div>
          <img className="pt-hero-img" src="/images/pets/illustration.jpg" alt="Illustration of Wilfredo with a big travel backpack" />
        </div>
        <div className="pt-stats">
          <div className="pt-stat"><span className="pt-stat-num">13</span><span className="pt-stat-label">Verified reviews</span></div>
          <div className="pt-stat"><span className="pt-stat-num">{dogCount}+ / {catCount}+</span><span className="pt-stat-label">Dogs / cats cared for</span></div>
          <div className="pt-stat"><span className="pt-stat-num">7</span><span className="pt-stat-label">Countries</span></div>
        </div>
      </header>

      <section className="pt-section">
        <h2 className="pt-h2">What I’m training in</h2>
        {courses.map((c) => (
          <div className="pt-course" key={c.title}>
            <div className="pt-course-head">
              <h3 className="pt-course-title">{c.title}</h3>
              <span className="pt-status">{c.status}</span>
            </div>
            <p className="pt-org">{c.org}</p>
            <p>{c.text}</p>
          </div>
        ))}
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">Coming in 2027</h2>
        <p className="pt-p">Once I finish these courses, I’ll offer two new services alongside sitting:</p>
        <ul className="pt-upcoming">
          {upcoming.map(([t, d]) => <li key={t}><strong>{t}</strong>{d}</li>)}
        </ul>
        <ClientServices />
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">How I work</h2>
        <ul className="pt-list">
          {howIWork.map(([t, d]) => (
            <li key={t}><strong>{t}</strong>{d}</li>
          ))}
        </ul>

        <div className="pt-booked">
          <p className="pt-booked-title">Already booked with me?</p>
          <p>Fill in your pets’ details before I arrive. It creates the emergency card and the daily care checklist.</p>
          <a className="pt-cta" href="/petsitting/prepare">Prepare your emergency card →</a>
        </div>
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">Photos</h2>
        <div className="pt-photos">
          {photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />)}
        </div>
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">Experience with</h2>
        <ul className="pt-chips">
          {experience.map((e) => <li key={e}>{e}</li>)}
        </ul>
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">Dogs and cats I’ve cared for</h2>
        <p className="pt-p">{dogsIntro}</p>
        {packs.map((pack, i) => (
          <div className="pt-pack" key={i}>
            <p className="pt-pack-place">
              <span>{pack.place}</span>
              {pack.year && <span>{pack.year}</span>}
            </p>
            {pack.animals.map((a, j) => <AnimalRow a={a} key={j} />)}
            {pack.note && <p className="pt-pack-note">{pack.note}</p>}
          </div>
        ))}
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">What pet parents say</h2>
        <div className="pt-reviews">
          {reviews.map((r) => (
            <blockquote className="pt-review" key={r.who}>
              <p>“{r.text}”</p>
              <footer><strong>{r.who}</strong> · {r.where} · {r.when}</footer>
            </blockquote>
          ))}
        </div>
        <p className="pt-small">From verified reviews on TrustedHousesitters.</p>
      </section>

      <section className="pt-section pt-contact">
        <h2 className="pt-h2">Get in touch</h2>
        <p className="pt-p">Tell me about your pets, where you live and your dates, and I’ll get back to you.</p>
        <a className="pt-cta" href="mailto:inbox@wilfredocasas.com?subject=Pet%20sitting">inbox@wilfredocasas.com</a>
      </section>
    </main>
  );
}

export default PetSitting;
