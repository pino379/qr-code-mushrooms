export type CapShape = 'round' | 'cone' | 'flat' | 'tall' | 'wavy'

export interface Mushroom {
  /** Position in the collection, 1–10. */
  number: number
  /** Secret slug printed in the QR code URL (/m/<code>). Hard to guess on purpose. */
  code: string
  name: string
  latin: string
  fact: string
  cap: string
  spots: string | null
  stem: string
  shape: CapShape
}

export const MUSHROOMS: Mushroom[] = [
  {
    number: 1,
    code: 'fly-agaric-r7k2',
    name: 'Fly Agaric',
    latin: 'Amanita muscaria',
    fact: 'The classic fairy-tale toadstool: scarlet cap, white warts. Beautiful, and poisonous.',
    cap: '#d7362b',
    spots: '#fff8ec',
    stem: '#f4ead6',
    shape: 'round',
  },
  {
    number: 2,
    code: 'chanterelle-m3x9',
    name: 'Chanterelle',
    latin: 'Cantharellus cibarius',
    fact: 'Golden, funnel-shaped and smelling faintly of apricots.',
    cap: '#f0a630',
    spots: null,
    stem: '#f6c565',
    shape: 'wavy',
  },
  {
    number: 3,
    code: 'porcini-q8v4',
    name: 'Porcini',
    latin: 'Boletus edulis',
    fact: 'A chunky king of the forest with sponge-like pores instead of gills.',
    cap: '#8a4b25',
    spots: null,
    stem: '#efdcb8',
    shape: 'round',
  },
  {
    number: 4,
    code: 'liberty-cap-z5n1',
    name: 'Liberty Cap',
    latin: 'Psilocybe semilanceata',
    fact: 'Small and pointy, named after the hats of the French Revolution.',
    cap: '#b98a4e',
    spots: null,
    stem: '#e9dcc0',
    shape: 'cone',
  },
  {
    number: 5,
    code: 'shaggy-ink-h2w6',
    name: 'Shaggy Ink Cap',
    latin: 'Coprinus comatus',
    fact: 'Melts into black ink as it ages. Once used for writing!',
    cap: '#f1ece2',
    spots: '#9a8f80',
    stem: '#fbf8f2',
    shape: 'tall',
  },
  {
    number: 6,
    code: 'oyster-b9t3',
    name: 'Oyster Mushroom',
    latin: 'Pleurotus ostreatus',
    fact: 'Grows in shelves on dead wood and eats tiny worms for extra nitrogen.',
    cap: '#9aa3a8',
    spots: null,
    stem: '#e6e3da',
    shape: 'flat',
  },
  {
    number: 7,
    code: 'parasol-k4d8',
    name: 'Parasol',
    latin: 'Macrolepiota procera',
    fact: 'Can grow as wide as a dinner plate, on a stem as tall as a ruler.',
    cap: '#c9a77c',
    spots: '#6b4a2b',
    stem: '#efe3cf',
    shape: 'flat',
  },
  {
    number: 8,
    code: 'violet-webcap-p6s2',
    name: 'Violet Webcap',
    latin: 'Cortinarius violaceus',
    fact: 'Deep purple all over, hiding in mossy forests.',
    cap: '#5b3a86',
    spots: null,
    stem: '#7d5ca8',
    shape: 'round',
  },
  {
    number: 9,
    code: 'morel-c1j7',
    name: 'Morel',
    latin: 'Morchella esculenta',
    fact: 'Looks like a honeycomb on a stick. Pops up in spring.',
    cap: '#a07a4a',
    spots: '#5c4126',
    stem: '#f1e6cf',
    shape: 'tall',
  },
  {
    number: 10,
    code: 'blue-pinkgill-y3f5',
    name: 'Sky-blue Pinkgill',
    latin: 'Entoloma hochstetteri',
    fact: 'A tiny, startlingly blue mushroom from New Zealand, even printed on their banknote.',
    cap: '#2f7ec4',
    spots: null,
    stem: '#5d9fd6',
    shape: 'cone',
  },
]

/**
 * The message revealed once all ten mushrooms are found.
 * Stored base64-encoded so it doesn't show up in plain text when someone
 * peeks at the page source. To change it, either set SECRET_MESSAGE_PLAIN below, or encode
 * your text in the browser console with:
 *   btoa(String.fromCharCode(...new TextEncoder().encode('your text')))
 */
const SECRET_MESSAGE_PLAIN: string | null = null
const SECRET_MESSAGE_ENCODED =
  'WW91IGZvdW5kIGV2ZXJ5IG11c2hyb29tIGluIHRoZSBmb3Jlc3QhIFRoZSB0cmVhc3VyZSBpcyBoaWRkZW4gdW5kZXIgdGhlIG9sZCBvYWsgdHJlZSBieSB0aGUgZ2F0ZS4='

export function getSecretMessage(): string {
  if (SECRET_MESSAGE_PLAIN) return SECRET_MESSAGE_PLAIN
  const bytes = Uint8Array.from(atob(SECRET_MESSAGE_ENCODED), (c) =>
    c.charCodeAt(0),
  )
  return new TextDecoder().decode(bytes)
}

export function findMushroomByCode(code: string): Mushroom | undefined {
  return MUSHROOMS.find((m) => m.code === code.toLowerCase())
}
