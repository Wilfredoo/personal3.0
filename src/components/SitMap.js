import React, { useState } from 'react';
import { geoConicConformal } from 'd3-geo';
import map from './europeMap.json';
import { places } from './dogsData';

const projection = geoConicConformal()
  .parallels(map.parallels)
  .rotate(map.rotate)
  .scale(map.scale)
  .translate(map.translate);

// 24×24 head silhouettes.
function Icon({ kind, on }) {
  const fill = on ? '#fff' : '#000';
  const eye = on ? '#000' : '#fff';
  const stroke = { stroke: on ? '#000' : '#fff', strokeWidth: 1.6, paintOrder: 'stroke', strokeLinejoin: 'round' };
  if (kind === 'cat') {
    return (
      <g>
        <path d="M3.5 2.5 L9 8 H15 L20.5 2.5 V13.5 A8.5 8 0 0 1 3.5 13.5 Z" fill={fill} {...stroke} />
        <circle cx="9" cy="13" r="1.4" fill={eye} />
        <circle cx="15" cy="13" r="1.4" fill={eye} />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx="5" cy="11" rx="3.2" ry="6.5" transform="rotate(18 5 11)" fill={fill} {...stroke} />
      <ellipse cx="19" cy="11" rx="3.2" ry="6.5" transform="rotate(-18 19 11)" fill={fill} {...stroke} />
      <rect x="6" y="3.5" width="12" height="17" rx="6" fill={fill} {...stroke} />
      <circle cx="9.7" cy="10.5" r="1.3" fill={eye} />
      <circle cx="14.3" cy="10.5" r="1.3" fill={eye} />
      <ellipse cx="12" cy="15.5" rx="2.2" ry="1.5" fill={eye} />
    </g>
  );
}

const plural = (kind, n) => (n === 1 ? `1 ${kind}` : `${n} ${kind}s`);

function AnimalRow({ a }) {
  if (a.name) {
    return (
      <div className="pt-row">
        <span className="pt-name">{a.name}</span>
        <span className="pt-meta">{a.breed || a.kind}{a.age ? ` / ${a.age}yr` : ''}</span>
      </div>
    );
  }
  return (
    <div className="pt-row">
      <span className="pt-name pt-name--count">{a.label || plural(a.kind, a.count || 1)}</span>
    </div>
  );
}

// Europe outline with a dog or cat per place I've sat. Tapping one shows who
// I looked after there. Everything comes from dogsData.js.
function SitMap({ land = '#e2d0ac' }) {
  const [active, setActive] = useState(null);
  const points = places
    .map((p) => {
      const xy = projection([p.at[1], p.at[0]]);
      return xy ? { ...p, x: xy[0], y: xy[1] } : null;
    })
    .filter(Boolean)
    // Draw the selected one last so it sits on top.
    .sort((a, b) => (a.name === active) - (b.name === active));
  const current = points.find((p) => p.name === active);

  return (
    <figure className="sitmap">
      <svg viewBox={`0 0 ${map.width} ${map.height}`} role="img" aria-label="Map of the places I've pet sat in Europe">
        <rect width={map.width} height={map.height} fill="#fff" onClick={() => setActive(null)} />
        {map.countries.map((d, i) => (
          <path key={i} d={d} fill={land} stroke="#000" strokeWidth="0.8" strokeLinejoin="round" onClick={() => setActive(null)} />
        ))}
        {points.map((p) => {
          const on = p.name === active;
          const size = (p.sits > 1 ? 38 : 32) * (on ? 1.15 : 1);
          return (
            <g
              key={p.name}
              className="sitmap-pt"
              role="button"
              tabIndex={0}
              aria-label={`${p.name}, ${p.sits} sit${p.sits > 1 ? 's' : ''}`}
              onClick={() => setActive(on ? null : p.name)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(on ? null : p.name); } }}
              transform={`translate(${p.x - size / 2} ${p.y - size / 2}) scale(${size / 24})`}
            >
              <rect x="-4" y="-4" width="32" height="32" fill="transparent" />
              <Icon kind={p.icon} on={on} />
            </g>
          );
        })}
      </svg>

      <figcaption className="sitmap-info">
        {current ? (
          <>
            <p className="pt-pack-place">
              <span>{current.name}</span>
              <span>{current.sits} sit{current.sits > 1 ? 's' : ''}</span>
            </p>
            {current.packs.map((pack, i) => (
              <div className="sitmap-pack" key={i}>
                <p className="sitmap-year">{pack.year}{pack.note ? ` · ${pack.note}` : ''}</p>
                {pack.animals.map((a, j) => <AnimalRow a={a} key={j} />)}
              </div>
            ))}
          </>
        ) : (
          <p className="sitmap-hint">{points.length} places · tap a dog or cat to see who I looked after there</p>
        )}
      </figcaption>
    </figure>
  );
}

export default SitMap;
