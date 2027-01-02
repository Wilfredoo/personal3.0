// Shared styles for /petsitting and /petsitting/contact.
export const SAND = '#e2d0ac';

export const PT_CSS = `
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
          box-sizing: border-box;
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
        .pt-photos { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; }
        .pt-photos img {
          display: block;
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          border: 2px solid #000;
          box-sizing: border-box;
          grid-column: span 2;
        }
        .pt-photos img:nth-child(n+5) { grid-column: span 3; aspect-ratio: 4 / 3; }
        .pt-photos .pt-photo-main { grid-column: 1 / -1; aspect-ratio: 3 / 2; border-width: 3px; }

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
          margin-top: 28px;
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

        .pt-reading {
          display: flex;
          gap: 6px 16px;
          flex-wrap: wrap;
          margin-top: 20px;
          padding: 14px 16px;
          background: #e2d0ac;
          border: 2px solid #000;
        }
        .pt-reading-k { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; flex: 0 0 100%; }

        /* Upcoming */
        .pt-upcoming { margin: 0 0 20px; padding: 0; list-style: none; }
        .pt-upcoming li {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px 20px;
          padding: 14px 0;
          border-bottom: 1px solid #ccc;
        }
        .pt-more {
          flex: none;
          border: 2px solid #000;
          padding: 8px 12px;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          text-decoration: none;
        }
        .pt-more:hover { background: #000; color: #fff !important; }
        @media (max-width: 520px) { .pt-upcoming li { flex-direction: column; align-items: flex-start; } }

        .pt-toggle {
          margin-top: 18px;
          width: 100%;
          min-height: 46px;
          background: #fff;
          border: 2px solid #000;
          font: inherit;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          cursor: pointer;
          color: #000;
        }
        .pt-toggle:hover { background: #000; color: #fff; }

        /* Map */
        .sitmap { margin: 0; border: 3px solid #000; }
        .sitmap svg { display: block; width: 100%; height: auto; }
        .sitmap-pt { cursor: pointer; outline: none; }
        .sitmap-cap {
          border-top: 2px solid #000;
          padding: 10px 14px;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          min-height: 20px;
        }

        /* Contact form */
        .pt-form { display: grid; gap: 16px; max-width: 560px; }
        .pt-field span { display: block; margin-bottom: 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: #444; }
        .pt-field input, .pt-field select, .pt-field textarea {
          box-sizing: border-box;
          width: 100%;
          min-height: 44px;
          padding: 10px 12px;
          border: 2px solid #000;
          border-radius: 0;
          background: #fff;
          font: inherit;
          font-size: 16px;
          color: #000;
        }
        .pt-field textarea { min-height: 140px; resize: vertical; }
        .pt-hp { position: absolute; left: -9999px; }
        .pt-form .pt-cta { border: 0; cursor: pointer; font-family: inherit; justify-self: start; }
        .pt-err { margin: 0; color: #b00020; font-size: 12px; }
        .pt-upcoming strong { display: block; text-transform: uppercase; font-size: 13px; letter-spacing: 0.03em; }

        /* Contact */
        .pt-contact { text-align: left; }
`;
