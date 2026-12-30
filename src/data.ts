export type PartCode = 'PF-01' | 'PF-02' | 'PF-03' | 'PF-04';
export type Art = 'voxpop' | 'bardcast' | 'kinship';

export interface Part {
  code: PartCode;
  name: string;
  job: string;
  does: string;
  href: string;
  /** Parts with a spec have a page at /parts/<slug>/. */
  spec?: Spec;
}

export interface Spec {
  slug: string;
  repo: string;
  package: string;
  /** For a service: the package is only the client, so people run their own copy. */
  selfHost: boolean;
  does: string[];
  keeps: string[];
  never: string[];
  /** Other parts that depend on this one. */
  usedBy: PartCode[];
}

export interface Product {
  name: string;
  idea: string;
  art: Art;
  status: string;
  href: string;
  parts: Partial<Record<PartCode, 'used' | 'planned'>>;
}

export const PARTS: Part[] = [
  { code: 'PF-01', name: 'atproto-cf-auth', job: 'Sign-in', does: 'Accounts people own', href: '/parts/atproto-cf-auth/',
    spec: {
      slug: 'atproto-cf-auth',
      repo: 'https://github.com/phonicfactory/atproto-cf-auth',
      package: '@phonicfactory/atproto-cf-auth',
      selfHost: false,
      does: ['Signs people in with Bluesky', 'Works with D1, KV or Postgres', 'Lets services trust each other'],
      keeps: ['Sealed sessions'],
      never: ['Passwords'],
      usedBy: ['PF-02', 'PF-03'],
    } },
  { code: 'PF-02', name: 'Bouncer', job: 'Access', does: 'Who gets in', href: '/parts/bouncer/',
    spec: {
      slug: 'bouncer',
      repo: 'https://github.com/phonicfactory/bouncer',
      package: '@phonicfactory/bouncer-client',
      selfHost: true,
      does: ['Decides who can enter a space', 'Checks who is on a list', 'Signals when a space changes'],
      keeps: ['Account IDs', 'Space references', 'Hashed tokens'],
      never: ['Names', 'Phone numbers', 'Messages or audio'],
      usedBy: ['PF-03'],
    } },
  { code: 'PF-03', name: 'Switchboard', job: 'Phone', does: 'Calls and texts', href: '/parts/switchboard/',
    spec: {
      slug: 'switchboard',
      repo: 'https://github.com/phonicfactory/switchboard',
      package: '@phonicfactory/switchboard-client',
      selfHost: true,
      does: ['Answers calls and texts', 'Links phone numbers to accounts', 'Screens callers'],
      keeps: ['Callers’ numbers, hashed', 'Numbers it rents', 'Call settings'],
      never: ['Callers’ numbers in plain text'],
      usedBy: [],
    } },
  { code: 'PF-04', name: 'Antiphony', job: 'Audio', does: 'Stores and transcribes', href: 'https://docs.antiphony.dev' },
];

export const PRODUCTS: Product[] = [
  { name: 'Vox Pop', idea: 'Hear from your audience', art: 'voxpop', status: 'Live', href: 'https://voxpop.audio', parts: { 'PF-01': 'used', 'PF-03': 'used', 'PF-04': 'used' } },
  { name: 'Bardcast', idea: 'Turn game night into a show', art: 'bardcast', status: 'Launching soon', href: 'https://bardcast.app', parts: { 'PF-01': 'used', 'PF-02': 'planned', 'PF-04': 'used' } },
  { name: 'Kinship', idea: 'Keep up with your people', art: 'kinship', status: 'Launching soon', href: 'https://github.com/phonicfactory/kinship', parts: { 'PF-02': 'used' } },
];

/** The Vox Pop prompt that receives voice messages. Null shows the recorder as not open yet. */
export const LAB_PROMPT = null as { handle: string; promptId: string } | null;
