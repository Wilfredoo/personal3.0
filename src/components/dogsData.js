// Animals I've cared for, shown on /petsitting.

export const intro =
  "Even though I feel an affinity with all animals, I have a special relationship " +
  "with dogs. I am particularly fond of medium and large dogs with difficult " +
  "temperaments — whether anxiety or aggression — as they challenge me to understand " +
  "and adapt to them in order to build a bridge of trust between us.";


// Each pack is one sit / household, newest first. `kind` is 'dog', 'cat' or
// another animal. Entries without a name show as a count (e.g. "3 cats") —
// add names when you have them.
export const packs = [
  { place: 'Berlin, Germany', year: '2026', animals: [
    { kind: 'dog', count: 2 }, { kind: 'cat', count: 1 } ] },
  { place: 'Berlin, Germany', year: '2026', animals: [
    { kind: 'dog', count: 1 } ] },
  { place: 'Espinhal, Portugal', year: '2026', animals: [
    { name: 'Yugen', kind: 'dog', breed: 'Greater Swiss Mountain Dog', age: 5 },
    { name: 'Zuri', kind: 'dog', breed: 'Greater Swiss Mountain Dog', age: 5 } ] },
  { place: 'Berlin, Germany', year: '2026', animals: [
    { kind: 'cat', count: 3 } ] },
  { place: 'Ponte de Lima, Portugal', year: '2026', animals: [
    { name: 'Sky', kind: 'dog', breed: 'Mix-Breed' },
    { name: 'Walli', kind: 'dog', breed: 'Mix-Breed' },
    { name: 'Luna', kind: 'dog', breed: 'Mix-Breed' } ] },
  { place: 'Landscheid, Germany', year: '2025–2026', note: 'Two sits.', animals: [
    { name: 'Dobby', kind: 'dog', breed: 'Australian Shepherd', age: 5 },
    { name: 'Lucy', kind: 'dog', breed: 'Australian Shepherd', age: 7 } ] },
  { place: 'Vitinia, Italy', year: '2026', animals: [
    { name: 'Rea', kind: 'dog', breed: 'Labrador Retriever', age: 9 } ] },
  { place: 'Berlin, Germany', year: '2025', animals: [
    { name: 'Boom', kind: 'rabbit', breed: 'Senior rabbit, on medication' } ] },
  { place: 'Zürich, Switzerland', year: '2025', animals: [
    { kind: 'cat', count: 2 } ] },
  { place: 'Queidersbach, Germany', year: '2025', animals: [
    { kind: 'dog', label: 'Senior dogs, some on medication' } ] },
  { place: 'Louvain-la-Neuve, Belgium', year: '2025', animals: [
    { name: 'Pitchou', kind: 'dog', breed: 'Mix-Breed', age: 6 },
    { name: 'Trixie', kind: 'dog', breed: 'Mix-Breed', age: 3 } ] },
  { place: 'Bela, North-East Germany', year: '2025', animals: [
    { name: 'Misty', kind: 'dog', breed: 'Border Collie Mix' } ] },
  { place: 'Weiden, Germany', year: '2025', animals: [
    { name: 'Bo', kind: 'dog', breed: 'Rhodesian Ridgeback', age: 10 },
    { name: 'Hendrix', kind: 'dog', breed: 'Mix-Breed', age: 6 } ] },
  { place: 'Nuremberg, Germany', year: '2025', animals: [
    { name: 'Trixie', kind: 'dog', breed: 'Poodle' } ] },
  { place: 'Najac, Occitanie, France', year: '2025', animals: [
    { name: 'Poppie', kind: 'dog', breed: 'Australian Shepherd' },
    { name: 'Nazar', kind: 'dog', breed: 'Australian Shepherd' },
    { kind: 'goat', count: 5 },
    { kind: 'gerbil', count: 1 } ] },
  { place: 'Berlin, Germany', year: 'Before 2025', note: 'Looked after her many times over the years.', animals: [
    { name: 'Tomomi', kind: 'dog' } ] },
];

const countOf = (kind) => packs.reduce((n, p) => n + p.animals
  .filter((a) => a.kind === kind && !a.label)
  .reduce((m, a) => m + (a.count || 1), 0), 0);

export const dogCount = countOf('dog');
export const catCount = countOf('cat');
