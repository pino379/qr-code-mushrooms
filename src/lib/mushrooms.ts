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
    name: 'reuzen vliegenzam',
    latin: 'Amanita muscaria',
    fact: 'De grootste van alle paddestoelen in Nederland. Helaas niet eetbaar.',
    cap: '#d7362b',
    spots: '#fff8ec',
    stem: '#f4ead6',
    shape: 'round',
  },
  {
    number: 2,
    code: 'chanterelle-m3x9',
    name: 'Gekleurde tondelzwam',
    latin: 'Cantharellus cibarius',
    fact: 'Volgens oude volklegendes leven hier elfjes in.',
    cap: '#f0a630',
    spots: null,
    stem: '#ffffff',
    shape: 'wavy',
  },
  {
    number: 3,
    code: 'porcini-q8v4',
    name: 'Amandelboleet',
    latin: 'Boletus edulis',
    fact: 'De zoete smaak is geliefd bij veel mensen.',
    cap: '#8a4b25',
    spots: null,
    stem: '#efdcb8',
    shape: 'round',
  },
  {
    number: 4,
    code: 'liberty-cap-z5n1',
    name: 'blauwe trilzwam',
    latin: 'Psilocybe semilanceata',
    fact: 'Ziet er smakelijk uit maar is helaas giftig.',
    cap: '#b98a4e',
    spots: null,
    stem: '#ffffff',
    shape: 'wavy',
  },
  {
    number: 5,
    code: 'shaggy-ink-h2w6',
    name: 'Gekleurde inktzwam',
    latin: 'Coprinus comatus',
    fact: 'De bonte kleuren maken dit exemplaar een pareltje om te vinden.',
    cap: '#f1ece2',
    spots: '#9a8f80',
    stem: '#fbf8f2',
    shape: 'tall',
  },
  {
    number: 6,
    code: 'oyster-b9t3',
    name: 'Gevlekte inktviszwam',
    latin: 'Pleurotus ostreatus',
    fact: 'Pas op dat hij je niet opeet!',
    cap: '#ffffff',
    spots: null,
    stem: '#e6e3da',
    shape: 'flat',
  },
  {
    number: 7,
    code: 'parasol-k4d8',
    name: 'Paarse vliegenzwam',
    latin: 'Macrolepiota procera',
    fact: 'Door de paarse kleur lastig te verwarren met de gewone vliegenzwam',
    cap: '#5b3a86',
    spots: '#fff8ec',
    stem: '#efe3cf',
    shape: 'flat',
  },
  {
    number: 8,
    code: 'violet-webcap-p6s2',
    name: 'Lichtgevend fluweelpootje',
    latin: 'Cortinarius violaceus',
    fact: 'Deze paddestoel werd vroeger gebruikt als lamp.',
    cap: '#5b3a86',
    spots: null,
    stem: '#7d5ca8',
    shape: 'round',
  },
  {
    number: 9,
    code: 'morel-c1j7',
    name: 'Wassen morielje',
    latin: 'Morchella esculenta',
    fact: 'Lijkt net een klein bijenkorfje door de structuur.',
    cap: '#a07a4a',
    spots: '#5c4126',
    stem: '#f1e6cf',
    shape: 'tall',
  },
  {
    number: 10,
    code: 'blue-pinkgill-y3f5',
    name: 'Paarse oesterzwam',
    latin: 'Entoloma hochstetteri',
    fact: 'Niet te verwarren met de grijze, bleke, gele of roze oesterzwam.',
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
const SECRET_MESSAGE_PLAIN : string | null =  'Gefeliciteerd! Je hebt alle 10 paddenstoelen gevonden. Je geheime schat ligt op zolder in een doos met top secret!'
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
