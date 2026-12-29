import type { ContextSource } from './element-context-types'

export const contextSources: ContextSource[] = [
  {
    id: 'iupac',
    label: 'Periodic Table of Elements',
    publisher: 'IUPAC',
    url: 'https://iupac.org/what-we-do/periodic-table-of-elements/',
  },
  {
    id: 'pubchem',
    label: 'Element record',
    publisher: 'PubChem — NIH/NLM',
    url: 'https://pubchem.ncbi.nlm.nih.gov/element/',
    elementUrlTemplate: 'https://pubchem.ncbi.nlm.nih.gov/element/{atomicNumber}',
  },
  {
    id: 'rsc',
    label: 'Periodic Table element profile',
    publisher: 'Royal Society of Chemistry',
    url: 'https://periodic-table.rsc.org/',
    elementUrlTemplate: 'https://periodic-table.rsc.org/element/{atomicNumber}/',
  },
  {
    id: 'usgs',
    label: 'Mineral Commodity Summaries',
    publisher: 'U.S. Geological Survey',
    url: 'https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries',
  },
  {
    id: 'nih-ods',
    label: 'Dietary supplement fact sheets',
    publisher: 'NIH Office of Dietary Supplements',
    url: 'https://ods.od.nih.gov/factsheets/list-all/',
  },
  {
    id: 'cdc-atsdr',
    label: 'Toxicological Profiles',
    publisher: 'CDC / ATSDR',
    url: 'https://www.atsdr.cdc.gov/toxicological-profiles/',
  },
  {
    id: 'doe',
    label: 'Superheavy elements and isotope research',
    publisher: 'U.S. Department of Energy',
    url: 'https://www.energy.gov/science/doe-explainssuperheavy-elements',
  },
  {
    id: 'ciaaw-2021',
    label: 'Standard atomic weights of the elements 2021 (IUPAC Technical Report)',
    publisher: 'Prohaska et al. (2022), Pure Appl. Chem. — IUPAC/CIAAW',
    url: 'https://doi.org/10.1515/pac-2019-0603',
  },
  {
    id: 'ciaaw-2024',
    label: 'Standard atomic weights of three technology-critical elements revised (Gd, Lu, Zr)',
    publisher: 'IUPAC / CIAAW (2024)',
    url: 'https://iupac.org/standard-atomic-weights-of-three-technology-critical-elements-revised/',
  },
  {
    id: 'nubase-2020',
    label: 'The NUBASE2020 evaluation of nuclear physics properties',
    publisher: 'Kondev et al. (2021), Chinese Phys. C — NUBASE2020',
    url: 'https://doi.org/10.1088/1674-1137/abddae',
  },
  {
    id: 'nist-asd',
    label: 'NIST Atomic Spectra Database (ASD)',
    publisher: 'NIST Atomic Spectra Database',
    url: 'https://www.nist.gov/pml/atomic-spectra-database',
  },
  {
    id: 'nist-webbook',
    label: 'NIST Chemistry WebBook (SRD 69)',
    publisher: 'NIST Chemistry WebBook',
    url: 'https://webbook.nist.gov/chemistry/',
  },
  {
    id: 'crc-handbook',
    label: 'CRC Handbook of Chemistry and Physics',
    publisher: 'CRC Handbook of Chemistry and Physics',
    url: 'https://www.hbcponline.com',
  },
  {
    id: 'johnson-2019',
    label: 'Populating the periodic table: Nucleosynthesis of the elements',
    publisher: 'Johnson (2019), Science',
    url: 'https://doi.org/10.1126/science.aau9540',
  },
  {
    id: 'kobayashi-2020',
    label: 'The Origin of Elements from Carbon to Uranium',
    publisher: 'Kobayashi, Karakas & Lugaro (2020), Astrophys. J.',
    url: 'https://doi.org/10.3847/1538-4357/abae65',
  },
  {
    id: 'schmedt-2012',
    label: 'Occurrence of Difluorine F₂ in Nature—In Situ Proof and Quantification by NMR Spectroscopy',
    publisher: 'Schmedt auf der Günne et al. (2012), Angew. Chem. Int. Ed.',
    url: 'https://doi.org/10.1002/anie.201203515',
  },
  {
    id: 'treguer-2013',
    label: 'The World Ocean Silica Cycle',
    publisher: 'Tréguer & De La Rocha (2013), Annu. Rev. Mar. Sci.',
    url: 'https://doi.org/10.1146/annurev-marine-121211-172346',
  },
  {
    id: 'mccall-2014',
    label: 'Bromine Is an Essential Trace Element for Assembly of Collagen IV Scaffolds',
    publisher: 'McCall et al. (2014), Cell',
    url: 'https://doi.org/10.1016/j.cell.2014.05.009',
  },
  {
    id: 'decelle-2022',
    label: 'Micro- and nanometric characterization of the celestite skeleton of Acantharia',
    publisher: 'Decelle et al. (2022), Sci. Rep.',
    url: 'https://doi.org/10.1038/s41598-022-06974-2',
  },
  {
    id: 'merrill-1952',
    label: 'Spectroscopic Observations of Stars of Class S',
    publisher: 'Merrill (1952), Astrophys. J.',
    url: 'https://doi.org/10.1086/145589',
  },
  {
    id: 'lane-2005',
    label: 'Biochemistry: A cadmium enzyme from a marine diatom',
    publisher: 'Lane et al. (2005), Nature',
    url: 'https://doi.org/10.1038/435042a',
  },
  {
    id: 'pol-2014',
    label: 'Rare earth metals are essential for methanotrophic life in volcanic mudpots',
    publisher: 'Pol et al. (2014), Environ. Microbiol.',
    url: 'https://doi.org/10.1111/1462-2920.12249',
  },
  {
    id: 'marcillac-2003',
    label: 'Experimental detection of α-particles from the radioactive decay of natural bismuth',
    publisher: 'de Marcillac et al. (2003), Nature',
    url: 'https://doi.org/10.1038/nature01541',
  },
  {
    id: 'hermann-2013',
    label: 'Condensed Astatine: Monatomic and Metallic',
    publisher: 'Hermann, Hoffmann & Ashcroft (2013), Phys. Rev. Lett.',
    url: 'https://doi.org/10.1103/PhysRevLett.111.116404',
  },
  {
    id: 'carter-2021',
    label: 'Structural and spectroscopic characterization of an einsteinium complex',
    publisher: 'Carter et al. (2021), Nature',
    url: 'https://doi.org/10.1038/s41586-020-03179-3',
  },
  {
    id: 'sato-2015',
    label: 'Measurement of the first ionization potential of lawrencium, element 103',
    publisher: 'Sato et al. (2015), Nature',
    url: 'https://doi.org/10.1038/nature14342',
  },
  {
    id: 'eichler-2000',
    label: 'Chemical characterization of bohrium (element 107)',
    publisher: 'Eichler et al. (2000), Nature',
    url: 'https://doi.org/10.1038/35024044',
  },
  {
    id: 'dullmann-2002',
    label: 'Chemical investigation of hassium (element 108)',
    publisher: 'Düllmann et al. (2002), Nature',
    url: 'https://doi.org/10.1038/nature00980',
  },
  {
    id: 'eichler-2007',
    label: 'Chemical characterization of element 112',
    publisher: 'Eichler et al. (2007), Nature',
    url: 'https://doi.org/10.1038/nature05761',
  },
  {
    id: 'turler-2013',
    label: 'Advances in the Production and Chemistry of the Heaviest Elements',
    publisher: 'Türler & Pershina (2013), Chem. Rev.',
    url: 'https://doi.org/10.1021/cr3002438',
  },
  {
    id: 'even-2014',
    label: 'Synthesis and detection of a seaborgium carbonyl complex',
    publisher: 'Even et al. (2014), Science',
    url: 'https://doi.org/10.1126/science.1255720',
  },
  {
    id: 'mewes-2019',
    label: 'Oganesson Is a Semiconductor: On the Relativistic Band-Gap Narrowing in the Heaviest Noble-Gas Solids',
    publisher: 'Mewes et al. (2019), Angew. Chem. Int. Ed.',
    url: 'https://doi.org/10.1002/anie.201908327',
  },
  {
    id: 'schwerdtfeger-2020',
    label: 'The periodic table and the physics that drives it',
    publisher: 'Schwerdtfeger, Smits & Pyykkö (2020), Nat. Rev. Chem.',
    url: 'https://doi.org/10.1038/s41570-020-0195-y',
  },
  {
    id: 'yakushev-2022',
    label: 'On the adsorption and reactivity of element 114, flerovium',
    publisher: 'Yakushev et al. (2022), Front. Chem.',
    url: 'https://doi.org/10.3389/fchem.2022.976635',
  },
]

export const contextSourceById = Object.fromEntries(contextSources.map((source) => [source.id, source]))

export function sourceUrl(source: ContextSource, atomicNumber: number): string {
  return source.elementUrlTemplate?.replace('{atomicNumber}', String(atomicNumber)) ?? source.url
}
