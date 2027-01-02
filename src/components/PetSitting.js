import React, { Suspense, lazy, useState } from 'react';
import { packs, dogCount, catCount, intro as dogsIntro } from './dogsData';
import { PT_CSS } from './petSittingStyles';

const photos = [
  { src: '/images/pets/frenchie.jpg', alt: 'Wilfredo lifting up a happy French Bulldog' },
  { src: '/images/pets/road.jpg', alt: 'A Border Collie on a long lead on a country road' },
  { src: '/images/pets/field.jpg', alt: 'A dog running through a green field at dusk' },
  { src: '/images/pets/kitten.jpg', alt: 'Wilfredo holding a sleeping grey kitten' },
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
    text: 'A 7-module course on how animals behave and how to recognise and assess their welfare, with a focus on dogs and cats. It’s taught by Edinburgh animal welfare researchers and vets.',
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

// Teaser only: "More info" opens the contact form with the service preselected.
const upcoming = [
  ['first-aid', 'First-aid-trained sitting', 'A sitter who knows the signs of an emergency and what to do first.'],
  ['manners', 'Manners practice', 'Gentle, reward-based lead walking and recall practice with your dog.'],
];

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

// Loaded only on this page, so the map data doesn't weigh down the rest of the site.
const SitMap = lazy(() => import('./SitMap'));

const featured = { src: '/images/pets/forest.jpg', alt: 'Wilfredo holding a light-coloured dog in a snowy forest' };

const PREVIEW = 3; // sits shown before "Show all"

function Animals() {
  const [open, setOpen] = useState(false);
  const shown = open ? packs : packs.slice(0, PREVIEW);
  return (
    <>
      {shown.map((pack, i) => (
        <div className="pt-pack" key={i}>
          <p className="pt-pack-place">
            <span>{pack.place}</span>
            {pack.year && <span>{pack.year}</span>}
          </p>
          {pack.animals.map((a, j) => <AnimalRow a={a} key={j} />)}
          {pack.note && <p className="pt-pack-note">{pack.note}</p>}
        </div>
      ))}
      {packs.length > PREVIEW && (
        <button type="button" className="pt-toggle" onClick={() => setOpen(!open)}>
          {open ? 'Show less ↑' : `Show all ${packs.length} sits ↓`}
        </button>
      )}
    </>
  );
}

function PetSitting() {
  return (
    <main className="pt-root">
      <style>{PT_CSS}</style>

      <a href="/" className="pt-back">← Back</a>

      <header>
        <div className="pt-hero">
          <div className="pt-hero-text">
            <p className="pt-kicker">Pet sitting · Europe</p>
            <h1 className="pt-title">Wilfredo&nbsp;Casas</h1>
            <p className="pt-lead">
              I grew up in Peru surrounded by dogs, rabbits, guinea pigs, turtles and parrots. For the past two years I’ve looked after other people’s animals in their homes across Europe.
            </p>
            <p className="pt-lead">
              Big dogs, puppies, seniors, anxious dogs, cats and the occasional goat. I’m now studying animal behaviour and training to become a dog trainer.
            </p>
            <a className="pt-cta" href="/petsitting/contact">Get in touch</a>
          </div>
          <img className="pt-hero-img" src="/images/pets/illustration.jpg" alt="Illustration of Wilfredo with a big travel backpack" />
        </div>
        <div className="pt-stats">
          <div className="pt-stat"><span className="pt-stat-num">13</span><span className="pt-stat-label">Verified reviews</span></div>
          <div className="pt-stat"><span className="pt-stat-num">{dogCount}+ / {catCount}+</span><span className="pt-stat-label">Dogs / cats cared for</span></div>
          <div className="pt-stat"><span className="pt-stat-num">7</span><span className="pt-stat-label">Countries</span></div>
        </div>
      </header>

      <div className="pt-booked">
        <p className="pt-booked-title">Already booked with me?</p>
        <p>Fill in your pets’ details before I arrive. It creates the emergency card and the daily care checklist.</p>
        <a className="pt-cta" href="/petsitting/prepare">Prepare your emergency card →</a>
      </div>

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
        <div className="pt-reading">
          <span className="pt-reading-k">Currently reading</span>
          <span><strong>The Other End of the Leash</strong> by Patricia B. McConnell, a behaviourist’s look at why we act the way we do around dogs, and how dogs read us.</span>
        </div>
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">Coming in 2027</h2>
        <p className="pt-p">Once I finish these courses, I’ll offer two new services alongside sitting:</p>
        <ul className="pt-upcoming">
          {upcoming.map(([id, t, d]) => (
            <li key={id}>
              <div>
                <strong>{t}</strong>{d}
              </div>
              <a className="pt-more" href={`/petsitting/contact?about=${id}`}>More info →</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">How I work</h2>
        <ul className="pt-list">
          {howIWork.map(([t, d]) => (
            <li key={t}><strong>{t}</strong>{d}</li>
          ))}
        </ul>
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">Photos</h2>
        <div className="pt-photos">
          {photos.slice(0, 3).map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />)}
          <img className="pt-photo-main" src={featured.src} alt={featured.alt} loading="lazy" />
          {photos.slice(3).map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />)}
        </div>
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">Where I’ve sat</h2>
        <Suspense fallback={<div className="sitmap" style={{ aspectRatio: '800 / 640' }} />}>
          <SitMap />
        </Suspense>
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">Dogs and cats I’ve cared for</h2>
        <p className="pt-p">{dogsIntro}</p>
        <Animals />
      </section>

      <section className="pt-section">
        <h2 className="pt-h2">Experience with</h2>
        <ul className="pt-chips">
          {experience.map((e) => <li key={e}>{e}</li>)}
        </ul>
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
        <p className="pt-p">Questions about a sit, or about what’s coming in 2027? Send me a message.</p>
        <a className="pt-cta" href="/petsitting/contact">Contact me</a>
      </section>
    </main>
  );
}

export default PetSitting;
