import React, { useState } from 'react';
import { PT_CSS } from './petSittingStyles';

const topics = {
  sitting: 'A pet sit',
  'first-aid': 'First-aid-trained sitting (2027)',
  manners: 'Manners practice (2027)',
  other: 'Something else',
};

function PetSittingContact() {
  const initial = typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('about')
    : null;
  const [f, setF] = useState({
    name: '', email: '', about: topics[initial] ? initial : 'sitting', pets: '', message: '', website: '',
  });
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    setError('');
    try {
      const res = await fetch('/.netlify/functions/petsitting-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, about: topics[f.about] }),
      });
      if (!res.ok) throw new Error((await res.text()) || 'Could not send right now.');
      setState('sent');
    } catch (err) {
      setError(/fetch|load failed|network/i.test(err.message)
        ? 'The connection dropped. Please check your internet and try again.'
        : err.message);
      setState('error');
    }
  };

  return (
    <main className="pt-root">
      <style>{PT_CSS}</style>
      <a href="/petsitting" className="pt-back">← Back</a>

      <h1 className="pt-title">Get in touch</h1>

      {state === 'sent' ? (
        <div className="pt-booked">
          <p className="pt-booked-title">Thanks, {f.name.split(' ')[0]}!</p>
          <p>Your message is on its way. I’ll reply to {f.email} soon.</p>
        </div>
      ) : (
        <>
          <p className="pt-p">Tell me a bit about your pets and what you’d like to know, and I’ll get back to you by email.</p>
          <form className="pt-form" onSubmit={submit}>
            <label className="pt-field">
              <span>Your name</span>
              <input required value={f.name} onChange={set('name')} autoComplete="name" maxLength={100} />
            </label>
            <label className="pt-field">
              <span>Your email</span>
              <input required type="email" value={f.email} onChange={set('email')} autoComplete="email" maxLength={200} />
            </label>
            <label className="pt-field">
              <span>I’m asking about</span>
              <select value={f.about} onChange={set('about')}>
                {Object.entries(topics).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
            <label className="pt-field">
              <span>Your pets (optional)</span>
              <input value={f.pets} onChange={set('pets')} placeholder="e.g. 2 dogs, 1 cat" maxLength={300} />
            </label>
            <label className="pt-field">
              <span>Message</span>
              <textarea required value={f.message} onChange={set('message')} maxLength={3000} />
            </label>
            <label className="pt-hp" aria-hidden="true">
              Leave this empty
              <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} />
            </label>
            {state === 'error' && <p className="pt-err">{error}</p>}
            <button type="submit" className="pt-cta" disabled={state === 'sending'}>
              {state === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        </>
      )}
    </main>
  );
}

export default PetSittingContact;
