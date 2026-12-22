import { RegExpMatcher, englishDataset, englishRecommendedTransformers } from 'obscenity';
const rudeM = new RegExpMatcher({ ...englishDataset.build(), ...englishRecommendedTransformers });
export const rude = v => rudeM.hasMatch(v);
export const clean = (n, max, alt) => { const v = String(n || '').replace(/[^\p{L}\p{N} '_.!\-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, max); return v && !rude(v) ? v : alt; };
export const sha = async v => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)))].map(b => b.toString(16).padStart(2, '0')).join('');
