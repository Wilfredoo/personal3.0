// Animals I've cared for, shown on /petsitting.

export const intro =
  "Even though I feel an affinity with all animals, I have a special relationship " +
  "with dogs. I am particularly fond of medium and large dogs with difficult " +
  "temperaments — whether anxiety or aggression — as they challenge me to understand " +
  "and adapt to them in order to build a bridge of trust between us.";


// Each pack is one sit / household, newest first.
// - `kind` is 'dog', 'cat' or another animal. Entries without a name show as
//   a count (e.g. "3 cats") — add names when you have them.
// - `at` is [latitude, longitude] for the map. Leave it out if unsure; the sit
//   still shows in the list.
const BERLIN = [52.52, 13.405];
export const packs = [
  { place: 'Berlin, Germany', year: '2026', at: BERLIN, animals: [
    { kind: 'dog', count: 2 }, { kind: 'cat', count: 1 } ] },
  { place: 'Berlin, Germany', year: '2026', at: BERLIN, animals: [
    { name: 'Leo Leo', kind: 'dog', breed: 'Mix-Breed', age: 6 } ] },
  { place: 'Vila do Mato, Portugal', year: '2026', animals: [
    { name: 'Poeta', kind: 'dog', age: 10 },
    { name: 'Bobby', kind: 'dog', age: 2 },
    { name: 'Zippy', kind: 'cat', age: 9 } ] },
  { place: 'Espinhal, Portugal', year: '2026', at: [40.0, -8.35], animals: [
    { name: 'Yugen', kind: 'dog', breed: 'Greater Swiss Mountain Dog', age: 5 },
    { name: 'Zuri', kind: 'dog', breed: 'Greater Swiss Mountain Dog', age: 5 } ] },
  { place: 'Berlin, Germany', year: '2026', at: BERLIN, animals: [
    { kind: 'cat', count: 3 } ] },
  { place: 'Ponte de Lima, Portugal', year: '2026', at: [41.767, -8.583], animals: [
    { name: 'Sky', kind: 'dog', breed: 'Mix-Breed' },
    { name: 'Walli', kind: 'dog', breed: 'Mix-Breed' },
    { name: 'Luna', kind: 'dog', breed: 'Mix-Breed' } ] },
  { place: 'Landscheid, Germany', year: '2025–2026', at: [49.98, 6.77], sits: 2, note: 'Two sits.', animals: [
    { name: 'Dobby', kind: 'dog', breed: 'Australian Shepherd', age: 5 },
    { name: 'Lucy', kind: 'dog', breed: 'Australian Shepherd', age: 7 } ] },
  { place: 'Vitinia, Italy', year: '2026', at: [41.79, 12.41], animals: [
    { name: 'Rea', kind: 'dog', breed: 'Labrador Retriever', age: 9 } ] },
  { place: 'Berlin, Germany', year: '2025', at: BERLIN, animals: [
    { name: 'Boom', kind: 'rabbit', breed: 'Senior rabbit, on medication' } ] },
  { place: 'Zürich, Switzerland', year: '2025', at: [47.37, 8.54], animals: [
    { kind: 'cat', count: 2 } ] },
  { place: 'Queidersbach, Germany', year: '2025', at: [49.37, 7.63], animals: [
    { kind: 'dog', label: 'Senior dogs, some on medication' } ] },
  { place: 'Louvain-la-Neuve, Belgium', year: '2025', at: [50.67, 4.61], animals: [
    { name: 'Pitchou', kind: 'dog', breed: 'Mix-Breed', age: 6 },
    { name: 'Trixie', kind: 'dog', breed: 'Mix-Breed', age: 3 } ] },
  { place: 'Bela, North-East Germany', year: '2025', animals: [
    { name: 'Misty', kind: 'dog', breed: 'Border Collie Mix' } ] },
  { place: 'Weiden, Germany', year: '2025', at: [49.675, 12.16], animals: [
    { name: 'Bo', kind: 'dog', breed: 'Rhodesian Ridgeback', age: 10 },
    { name: 'Hendrix', kind: 'dog', breed: 'Mix-Breed', age: 6 } ] },
  { place: 'Nuremberg, Germany', year: '2025', at: [49.45, 11.08], animals: [
    { name: 'Trixie', kind: 'dog', breed: 'Poodle' } ] },
  { place: 'Najac, Occitanie, France', year: '2025', at: [44.22, 1.97], animals: [
    { name: 'Poppie', kind: 'dog', breed: 'Australian Shepherd' },
    { name: 'Nazar', kind: 'dog', breed: 'Australian Shepherd' },
    { kind: 'goat', count: 5 },
    { kind: 'gerbil', count: 1 } ] },
  { place: 'Berlin, Germany', year: 'Before 2025', at: BERLIN, note: 'Looked after her many times over the years.', animals: [
    { name: 'Tomomi', kind: 'dog' } ] },
];

// One map marker per place, holding every sit there (newest first). The icon
// is a dog or a cat, whichever I looked after more of there.
export const places = Object.values(packs.reduce((acc, p) => {
  if (!p.at) return acc;
  const key = p.at.join(',');
  acc[key] = acc[key] || { name: p.place, at: p.at, sits: 0, packs: [], dogs: 0, cats: 0 };
  const place = acc[key];
  place.sits += p.sits || 1;
  place.packs.push(p);
  p.animals.forEach((an) => {
    if (an.kind === 'dog') place.dogs += an.count || 1;
    if (an.kind === 'cat') place.cats += an.count || 1;
  });
  return acc;
}, {})).map((pl) => ({ ...pl, icon: pl.cats > pl.dogs ? 'cat' : 'dog' }));

const countOf = (kind) => packs.reduce((n, p) => n + p.animals
  .filter((a) => a.kind === kind && !a.label)
  .reduce((m, a) => m + (a.count || 1), 0), 0);

export const dogCount = countOf('dog');
export const catCount = countOf('cat');
