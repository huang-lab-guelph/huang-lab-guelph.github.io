import currentMask from '@/assets/research/p97-5ftk-watermark.webp'
import switchDownBase from '@/assets/hero/switch-down-base.webp'
import switchDownHi from '@/assets/hero/switch-down-hi.webp'
import switchUpBase from '@/assets/hero/switch-up-base.webp'
import switchUpHi from '@/assets/hero/switch-up-hi.webp'
import ringBase from '@/assets/hero/ring-base.webp'
import ringHi from '@/assets/hero/ring-hi.webp'
import gfpBase from '@/assets/hero/gfp-base.webp'
import gfpHi from '@/assets/hero/gfp-hi.webp'

/*
 * Hero figure candidates. Structure figures are pairs of alpha masks rendered from RCSB
 * coordinates (base = the molecule, highlight = the feature the figure is about), painted with
 * the theme's primary and accent tokens so they follow light and dark mode. The spectrum is
 * drawn in SVG from the lab's deposited NMR assignments.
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
  /** Draw the p47 1H-15N peak map instead of a structure. */
  spectrum?: boolean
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
    id: 'spectrum',
    name: 'p47 fingerprint',
    alt: 'Two-dimensional 1H-15N NMR peak map of the p97 adaptor p47; peaks from its folded domains spread widely, peaks from its disordered linkers crowd into a narrow central band',
    caption: 'p47 ¹H-¹⁵N',
    source: 'BMRB 53127',
    frames: [],
    spectrum: true,
  },
  {
    id: 'ring',
    name: 'p97 with six p47 UBX domains',
    alt: 'The p97 N-D1 hexamer viewed down its axis, with a p47 UBX domain, highlighted, bound to each of its six N-terminal domains',
    caption: 'p97 ring with six p47 UBX domains',
    source: 'PDB 8HRZ',
    frames: [{ base: ringBase, highlight: ringHi, label: '' }],
  },
  {
    id: 'gfp',
    name: 'GFP',
    alt: 'Green fluorescent protein, a β-barrel with its chromophore highlighted at the centre',
    caption: 'GFP, an aptamer target',
    source: 'PDB 1EMA',
    frames: [{ base: gfpBase, highlight: gfpHi, label: '' }],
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
