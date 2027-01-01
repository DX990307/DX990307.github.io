import { publications } from './publications';

/** Link to a paper by its id in publications.ts. Fails the build on a typo. */
function paper(id: string, text: string): string {
  const match = publications.find((p) => p.id === id);
  if (!match) throw new Error(`news.ts: no publication with id "${id}"`);
  return `<a href="${match.url}">${text}</a>`;
}

/** Newest first. `html` may contain links. */
export const news = [
  {
    date: 'Nov 2025',
    html: `Two papers were accepted by HPCA 2026: ${paper('quco', 'QuCo')} and ${paper('hdpat', 'HDPAT')}.`,
  },
  {
    date: 'Mar 2025',
    html: `${paper('luthier', 'Luthier')} was accepted by ISPASS 2025.`,
  },
  {
    date: 'Mar 2025',
    html: `${paper('wafer-scale-gpus', 'Exploring the Wafer-Scale GPUs')} was accepted by GPGPU 2025.`,
  },
  {
    date: 'Jan 2024',
    html: `${paper('raindrops', 'Impact of Raindrops on Camera-Based Detection')} was accepted by MOST 2024.`,
  },
];
