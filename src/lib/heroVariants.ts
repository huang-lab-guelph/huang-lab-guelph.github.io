import currentMask from '@/assets/research/p97-5ftk-watermark.webp'
import switchDownBase from '@/assets/hero/switch-down-base.webp'
import switchDownHi from '@/assets/hero/switch-down-hi.webp'
import switchUpBase from '@/assets/hero/switch-up-base.webp'
import switchUpHi from '@/assets/hero/switch-up-hi.webp'
import methylBase from '@/assets/hero/methyl-base.webp'
import methylHi from '@/assets/hero/methyl-hi.webp'
import vatBase from '@/assets/hero/vat-base.webp'
import vatHi from '@/assets/hero/vat-hi.webp'
import p47Base from '@/assets/hero/p47-base.webp'
import p47Hi from '@/assets/hero/p47-hi.webp'

/*
 * Hero figure candidates. Each image is a pair of alpha masks rendered from RCSB coordinates
 * (base = the complex, highlight = the feature the figure is about), painted with the theme's
 * primary and accent tokens so the figure follows light and dark mode.
 */
interface Frame {
  base: string
  highlight?: string
  label: string
}

export interface HeroVariant {
  id: string
  name: string
  alt: string
  caption: string
  source: string
  frames: Frame[]
}

export const heroVariants: HeroVariant[] = [
  {
    id: 'switch',
    name: 'Molecular switch',
    alt: 'Side view of the p97 hexamer; its N-terminal domains, highlighted, move between a down (ADP) and an up (ATPγS) position',
    caption: 'p97 N-domains',
    source: 'PDB 5FTK · 5FTN',
    frames: [
      { base: switchDownBase, highlight: switchDownHi, label: 'down · ADP' },
      { base: switchUpBase, highlight: switchUpHi, label: 'up · ATPγS' },
    ],
  },
  {
    id: 'methyl',
    name: 'Methyl probes',
    alt: 'The p97 hexamer with its isoleucine δ1 methyl groups, the probes of methyl-TROSY NMR, highlighted as spheres',
    caption: 'Ile δ1 methyl probes on p97',
    source: 'PDB 5FTK',
    frames: [{ base: methylBase, highlight: methylHi, label: '' }],
  },
  {
    id: 'vat',
    name: 'VAT unfoldase',
    alt: 'Side view of the archaeal unfoldase VAT with its N-terminal domains highlighted',
    caption: 'VAT unfoldase, ATPγS state',
    source: 'PDB 5G4G',
    frames: [{ base: vatBase, highlight: vatHi, label: '' }],
  },
  {
    id: 'p47',
    name: 'p97 with p47',
    alt: 'The p97 N-D1 hexamer viewed from above, with bound fragments of its adaptor p47 highlighted',
    caption: 'p97 bound to adaptor p47',
    source: 'PDB 1S3S',
    frames: [{ base: p47Base, highlight: p47Hi, label: '' }],
  },
  {
    id: 'current',
    name: 'Current',
    alt: 'Ribbon model of the human p97 hexamer',
    caption: 'Human p97 hexamer',
    source: 'PDB 5FTK',
    frames: [{ base: currentMask, label: '' }],
  },
]
