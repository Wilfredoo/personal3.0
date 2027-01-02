import React, { useState } from 'react';
import { geoConicConformal } from 'd3-geo';
import map from './europeMap.json';
import { places } from './dogsData';

const projection = geoConicConformal()
  .parallels(map.parallels)
  .rotate(map.rotate)
  .scale(map.scale)
  .translate(map.translate);

// Europe outline with one square per place I've sat. Places and coordinates
// come from dogsData.js, so adding a sit there adds it here.
function SitMap({ land = '#e2d0ac' }) {
  const [active, setActive] = useState(null);
  const points = places
    .map((p) => {
      const xy = projection([p.at[1], p.at[0]]);
      return xy ? { ...p, x: xy[0], y: xy[1] } : null;
    })
    .filter(Boolean);
  const current = points.find((p) => p.name === active);

  return (
    <figure className="sitmap">
      <svg viewBox={`0 0 ${map.width} ${map.height}`} role="img" aria-label="Map of the places I've pet sat in Europe">
        <rect width={map.width} height={map.height} fill="#fff" />
        {map.countries.map((d, i) => (
          <path key={i} d={d} fill={land} stroke="#000" strokeWidth="0.8" strokeLinejoin="round" />
        ))}
        {points.map((p) => {
          const size = p.sits > 1 ? 16 : 11;
          const on = p.name === active;
          return (
            <g
              key={p.name}
              className="sitmap-pt"
              tabIndex={0}
              onMouseEnter={() => setActive(p.name)}
              onFocus={() => setActive(p.name)}
              onClick={() => setActive(p.name)}
            >
              <rect x={p.x - 14} y={p.y - 14} width={28} height={28} fill="transparent" />
              <rect
                x={p.x - size / 2}
                y={p.y - size / 2}
                width={size}
                height={size}
                fill={on ? '#fff' : '#000'}
                stroke="#000"
                strokeWidth="2.5"
              />
              <title>{p.name}{p.sits > 1 ? ` · ${p.sits} sits` : ''}</title>
            </g>
          );
        })}
      </svg>
      <figcaption className="sitmap-cap">
        {current
          ? <><strong>{current.name}</strong>{current.sits > 1 ? ` · ${current.sits} sits` : ''}</>
          : `${points.length} places · tap a square`}
      </figcaption>
    </figure>
  );
}

export default SitMap;
