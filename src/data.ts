export type PartCode = 'PF-01' | 'PF-02' | 'PF-03' | 'PF-04';
export type Art = 'voxpop' | 'bardcast' | 'kinship';

export interface Part {
  code: PartCode;
  name: string;
  job: string;
  does: string;
  href: string;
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
  { code: 'PF-01', name: 'atproto-cf-auth', job: 'Sign-in', does: 'Accounts people own', href: 'https://github.com/phonicfactory/atproto-cf-auth' },
  { code: 'PF-02', name: 'Bouncer', job: 'Access', does: 'Who gets in', href: 'https://github.com/phonicfactory/bouncer' },
  { code: 'PF-03', name: 'Switchboard', job: 'Phone', does: 'Calls and texts', href: 'https://github.com/phonicfactory/switchboard' },
  { code: 'PF-04', name: 'Antiphony', job: 'Audio', does: 'Stores and transcribes', href: 'https://docs.antiphony.dev' },
];

export const PRODUCTS: Product[] = [
  { name: 'Vox Pop', idea: 'Hear from your audience', art: 'voxpop', status: 'Live', href: 'https://voxpop.audio', parts: { 'PF-01': 'used', 'PF-03': 'used', 'PF-04': 'used' } },
  { name: 'Bardcast', idea: 'Turn game night into a show', art: 'bardcast', status: 'Launching soon', href: 'https://bardcast.app', parts: { 'PF-01': 'used', 'PF-02': 'planned', 'PF-04': 'used' } },
  { name: 'Kinship', idea: 'Keep up with your people', art: 'kinship', status: 'Launching soon', href: 'https://github.com/phonicfactory/kinship', parts: { 'PF-02': 'used' } },
];

/** The Vox Pop prompt that receives voice messages. Null shows the recorder as not open yet. */
export const LAB_PROMPT = null as { handle: string; promptId: string } | null;
