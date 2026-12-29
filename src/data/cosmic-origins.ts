import type { LocalizedText } from './element-context-types'

export type CosmicOriginId =
  | 'big-bang'
  | 'cosmic-rays'
  | 'low-mass-stars'
  | 'massive-stars'
  | 'white-dwarfs'
  | 'neutron-stars'
  | 'decay-synthetic'

export interface CosmicOriginMeta {
  id: CosmicOriginId
  color: string
  label: LocalizedText
  stellarSystem: LocalizedText
  summary: LocalizedText
}

export interface CosmicShare {
  origin: CosmicOriginId
  percent: number
}

export interface ElementCosmicOrigin {
  atomicNumber: number
  shares: CosmicShare[]
  sourceIds: string[]
}

export const cosmicOriginOrder: CosmicOriginId[] = [
  'big-bang',
  'cosmic-rays',
  'low-mass-stars',
  'massive-stars',
  'white-dwarfs',
  'neutron-stars',
  'decay-synthetic',
]

export const cosmicOriginMeta: Record<CosmicOriginId, CosmicOriginMeta> = {
  'big-bang': {
    id: 'big-bang',
    color: '#71cef5',
    label: {
      en: 'Big Bang fusion',
      sv: 'Big Bang-fusion',
      el: 'Σύντηξη Μεγάλης Έκρηξης',
    },
    stellarSystem: {
      en: 'Primordial universe (first ~20 min)',
      sv: 'Uruniversum (första ~20 min)',
      el: 'Αρχέγονο σύμπαν (πρώτα ~20 λεπτά)',
    },
    summary: {
      en: 'Primordial fusion shortly after the Big Bang forged nearly all hydrogen, most helium, and a fraction of solar-system lithium.',
      sv: 'Urfusion kort efter Big Bang skapade nästan allt väte, det mesta av heliumet och en del av solsystemets litium.',
      el: 'Η αρχέγονη σύντηξη λίγο μετά τη Μεγάλη Έκρηξη δημιούργησε σχεδόν όλο το υδρογόνο, το μεγαλύτερο μέρος του ηλίου και μέρος του λιθίου.',
    },
  },
  'cosmic-rays': {
    id: 'cosmic-rays',
    color: '#f4a8df',
    label: {
      en: 'Cosmic-ray fission',
      sv: 'Kosmisk strålning',
      el: 'Διάσπαση κοσμικών ακτίνων',
    },
    stellarSystem: {
      en: 'Interstellar space (spallation)',
      sv: 'Interstellär rymd (spallation)',
      el: 'Διαστρικός χώρος (θρυμματισμός)',
    },
    summary: {
      en: 'High-energy cosmic rays shatter heavier carbon, nitrogen, and oxygen nuclei in interstellar gas to produce beryllium, boron, and part of lithium.',
      sv: 'Högenergetisk kosmisk strålning klyver tyngre kol-, kväve- och syrekärnor i interstellär gas och bildar beryllium, bor och en del litium.',
      el: 'Κοσμικές ακτίνες υψηλής ενέργειας θρυμματίζουν βαρύτερους πυρήνες άνθρακα, αζώτου και οξυγόνου, παράγοντας βηρύλλιο, βόριο και μέρος του λιθίου.',
    },
  },
  'low-mass-stars': {
    id: 'low-mass-stars',
    color: '#7ee081',
    label: {
      en: 'Dying low-mass stars',
      sv: 'Döende lågmässiga stjärnor',
      el: 'Ετοιμοθάνατα άστρα μικρής μάζας',
    },
    stellarSystem: {
      en: 'Single AGB stars (1–8 M☉) · s-process',
      sv: 'Ensamma AGB-stjärnor (1–8 M☉) · s-processen',
      el: 'Μεμονωμένα άστρα AGB (1–8 M☉) · διεργασία s',
    },
    summary: {
      en: 'Single red-giant (AGB) stars shed carbon, nitrogen, and roughly half the elements heavier than iron via slow neutron capture (s-process), including Sr, Zr, Sn, Ba, W, and Pb.',
      sv: 'Ensamma röda jättestjärnor (AGB) sprider kol, kväve och ungefär hälften av grundämnena tyngre än järn via långsam neutroninfångning (s-processen), bland annat Sr, Zr, Sn, Ba, W och Pb.',
      el: 'Μεμονωμένοι ερυθροί γίγαντες (AGB) διασκορπίζουν άνθρακα, άζωτο και περίπου τα μισά στοιχεία βαρύτερα από τον σίδηρο μέσω αργής σύλληψης νετρονίων (διεργασία s), όπως Sr, Zr, Sn, Ba, W και Pb.',
    },
  },
  'massive-stars': {
    id: 'massive-stars',
    color: '#ffd84d',
    label: {
      en: 'Exploding massive stars',
      sv: 'Exploderande massiva stjärnor',
      el: 'Εκρήξεις άστρων μεγάλης μάζας',
    },
    stellarSystem: {
      en: 'Core-collapse supernovae (>8 M☉)',
      sv: 'Kärnkollapssupernovor (>8 M☉)',
      el: 'Υπερκαινοφανείς κατάρρευσης πυρήνα (>8 M☉)',
    },
    summary: {
      en: 'Massive stars (mostly single or binary) fuse elements up to iron and disperse oxygen, magnesium, silicon, aluminum, titanium, copper, zinc, and part of iron during core collapse.',
      sv: 'Massiva stjärnor (främst ensamma eller dubbelstjärnor) fusionerar grundämnen upp till järn och sprider syre, magnesium, kisel, aluminium, titan, koppar, zink och en del järn vid kärnkollaps.',
      el: 'Άστρα μεγάλης μάζας συντήκουν στοιχεία έως τον σίδηρο και διασκορπίζουν οξυγόνο, μαγνήσιο, πυρίτιο, αργίλιο, τιτάνιο, χαλκό, ψευδάργυρο και μέρος του σιδήρου κατά την κατάρρευση του πυρήνα.',
    },
  },
  'white-dwarfs': {
    id: 'white-dwarfs',
    color: '#ff8b5c',
    label: {
      en: 'Exploding white dwarfs',
      sv: 'Exploderande vita dvärgar',
      el: 'Εκρήξεις λευκών νάνων',
    },
    stellarSystem: {
      en: 'Binary Type Ia supernovae',
      sv: 'Binära typ Ia-supernovor',
      el: 'Δυαδικοί υπερκαινοφανείς τύπου Ia',
    },
    summary: {
      en: 'Runaway thermonuclear detonations of carbon–oxygen white dwarfs in binary systems forge the majority of Earth’s iron, chromium, manganese, cobalt, and nickel.',
      sv: 'Termonukleära explosioner av kol–syre-vita dvärgar i dubbelstjärnesystem skapar merparten av jordens järn, krom, mangan, kobolt och nickel.',
      el: 'Θερμοπυρηνικές εκρήξεις λευκών νάνων άνθρακα–οξυγόνου σε δυαδικά συστήματα σφυρηλατούν το μεγαλύτερο μέρος του σιδήρου, χρωμίου, μαγγανίου, κοβαλτίου και νικελίου.',
    },
  },
  'neutron-stars': {
    id: 'neutron-stars',
    color: '#b59cff',
    label: {
      en: 'Merging neutron stars',
      sv: 'Kolliderande neutronstjärnor',
      el: 'Συγχωνεύσεις αστέρων νετρονίων',
    },
    stellarSystem: {
      en: 'Binary mergers (and rare magnetized SNe) · r-process',
      sv: 'Binära sammanslagningar (och sällsynta magnetiserade SNe) · r-processen',
      el: 'Δυαδικές συγχωνεύσεις (και σπάνιοι μαγνητισμένοι SNe) · διεργασία r',
    },
    summary: {
      en: 'Rapid neutron capture (r-process) in colliding neutron-star binaries—and rare magneto-rotational supernovae—forged gold, platinum, iridium, europium, thorium, uranium, and most silver.',
      sv: 'Snabb neutroninfångning (r-processen) vid kolliderande neutronstjärnor – och sällsynta magnetorotationssupernovor – skapade guld, platina, iridium, europium, torium, uran och det mesta av silvret.',
      el: 'Η ταχεία σύλληψη νετρονίων (διεργασία r) σε συγκρούσεις δυαδικών αστέρων νετρονίων — και σπάνιους μαγνητοπεριστροφικούς υπερκαινοφανείς — δημιούργησε χρυσό, λευκόχρυσο, ιρίδιο, ευρώπιο, θόριο, ουράνιο και το μεγαλύτερο μέρος του αργύρου.',
    },
  },
  'decay-synthetic': {
    id: 'decay-synthetic',
    color: '#d8d2c5',
    label: {
      en: 'Decay / lab synthesis',
      sv: 'Sönderfall / labbsyntes',
      el: 'Διάσπαση / εργαστηριακή σύνθεση',
    },
    stellarSystem: {
      en: 'No surviving primordial solar-nebula deposit',
      sv: 'Ingen kvarvarande ursprunglig förekomst',
      el: 'Χωρίς διασωζόμενο αρχέγονο απόθεμα',
    },
    summary: {
      en: 'Short-lived radioactive elements whose primordial atoms decayed long ago; on Earth they arise only transiently in radioactive decay chains or are synthesized in reactors and accelerators.',
      sv: 'Kortlivade radioaktiva grundämnen vars ursprungliga atomer sönderföll för länge sedan; på jorden uppstår de bara tillfälligt i sönderfallskedjor eller framställs i reaktorer och acceleratorer.',
      el: 'Βραχύβια ραδιενεργά στοιχεία των οποίων τα αρχέγονα άτομα διασπάστηκαν προ πολλού· στη Γη εμφανίζονται μόνο παροδικά σε αλυσίδες διάσπασης ή συντίθενται σε αντιδραστήρες και επιταχυντές.',
    },
  },
}

// Approximate solar-system nucleosynthesis shares (%) synthesized from
// Johnson (2019), Science 363:474–478 and Kobayashi, Karakas & Lugaro (2020), ApJ 900:179.
const rawShares: Record<number, [CosmicOriginId, number][]> = {
  1: [['big-bang', 100]],
  2: [['big-bang', 90], ['low-mass-stars', 10]],
  3: [['low-mass-stars', 40], ['cosmic-rays', 35], ['big-bang', 25]],
  4: [['cosmic-rays', 100]],
  5: [['cosmic-rays', 100]],
  6: [['low-mass-stars', 75], ['massive-stars', 25]],
  7: [['low-mass-stars', 75], ['massive-stars', 25]],
  8: [['massive-stars', 100]],
  9: [['low-mass-stars', 60], ['massive-stars', 40]],
  10: [['massive-stars', 100]],
  11: [['massive-stars', 100]],
  12: [['massive-stars', 100]],
  13: [['massive-stars', 100]],
  14: [['massive-stars', 70], ['white-dwarfs', 30]],
  15: [['massive-stars', 95], ['white-dwarfs', 5]],
  16: [['massive-stars', 65], ['white-dwarfs', 35]],
  17: [['massive-stars', 80], ['white-dwarfs', 20]],
  18: [['massive-stars', 65], ['white-dwarfs', 35]],
  19: [['massive-stars', 85], ['white-dwarfs', 15]],
  20: [['massive-stars', 55], ['white-dwarfs', 45]],
  21: [['massive-stars', 85], ['white-dwarfs', 15]],
  22: [['massive-stars', 65], ['white-dwarfs', 35]],
  23: [['white-dwarfs', 55], ['massive-stars', 45]],
  24: [['white-dwarfs', 65], ['massive-stars', 35]],
  25: [['white-dwarfs', 75], ['massive-stars', 25]],
  26: [['white-dwarfs', 60], ['massive-stars', 40]],
  27: [['white-dwarfs', 55], ['massive-stars', 45]],
  28: [['white-dwarfs', 65], ['massive-stars', 35]],
  29: [['massive-stars', 80], ['white-dwarfs', 20]],
  30: [['massive-stars', 75], ['white-dwarfs', 25]],
  31: [['massive-stars', 80], ['low-mass-stars', 20]],
  32: [['massive-stars', 80], ['low-mass-stars', 20]],
  33: [['massive-stars', 80], ['low-mass-stars', 20]],
  34: [['massive-stars', 70], ['low-mass-stars', 20], ['neutron-stars', 10]],
  35: [['massive-stars', 65], ['low-mass-stars', 20], ['neutron-stars', 15]],
  36: [['massive-stars', 60], ['low-mass-stars', 30], ['neutron-stars', 10]],
  37: [['massive-stars', 50], ['low-mass-stars', 30], ['neutron-stars', 20]],
  38: [['low-mass-stars', 70], ['massive-stars', 15], ['neutron-stars', 15]],
  39: [['low-mass-stars', 70], ['massive-stars', 15], ['neutron-stars', 15]],
  40: [['low-mass-stars', 75], ['neutron-stars', 15], ['massive-stars', 10]],
  41: [['neutron-stars', 60], ['low-mass-stars', 40]],
  42: [['low-mass-stars', 45], ['neutron-stars', 35], ['massive-stars', 20]],
  43: [['decay-synthetic', 100]],
  44: [['neutron-stars', 55], ['low-mass-stars', 45]],
  45: [['neutron-stars', 75], ['low-mass-stars', 25]],
  46: [['neutron-stars', 55], ['low-mass-stars', 45]],
  47: [['neutron-stars', 80], ['low-mass-stars', 20]],
  48: [['neutron-stars', 55], ['low-mass-stars', 45]],
  49: [['neutron-stars', 70], ['low-mass-stars', 30]],
  50: [['low-mass-stars', 75], ['neutron-stars', 25]],
  51: [['neutron-stars', 65], ['low-mass-stars', 35]],
  52: [['neutron-stars', 80], ['low-mass-stars', 20]],
  53: [['neutron-stars', 90], ['low-mass-stars', 10]],
  54: [['neutron-stars', 80], ['low-mass-stars', 20]],
  55: [['neutron-stars', 85], ['low-mass-stars', 15]],
  56: [['low-mass-stars', 85], ['neutron-stars', 15]],
  57: [['low-mass-stars', 75], ['neutron-stars', 25]],
  58: [['low-mass-stars', 85], ['neutron-stars', 15]],
  59: [['low-mass-stars', 50], ['neutron-stars', 50]],
  60: [['low-mass-stars', 60], ['neutron-stars', 40]],
  61: [['decay-synthetic', 100]],
  62: [['neutron-stars', 70], ['low-mass-stars', 30]],
  63: [['neutron-stars', 95], ['low-mass-stars', 5]],
  64: [['neutron-stars', 80], ['low-mass-stars', 20]],
  65: [['neutron-stars', 90], ['low-mass-stars', 10]],
  66: [['neutron-stars', 85], ['low-mass-stars', 15]],
  67: [['neutron-stars', 90], ['low-mass-stars', 10]],
  68: [['neutron-stars', 80], ['low-mass-stars', 20]],
  69: [['neutron-stars', 85], ['low-mass-stars', 15]],
  70: [['neutron-stars', 65], ['low-mass-stars', 35]],
  71: [['neutron-stars', 80], ['low-mass-stars', 20]],
  72: [['low-mass-stars', 55], ['neutron-stars', 45]],
  73: [['neutron-stars', 55], ['low-mass-stars', 45]],
  74: [['low-mass-stars', 60], ['neutron-stars', 40]],
  75: [['neutron-stars', 85], ['low-mass-stars', 15]],
  76: [['neutron-stars', 90], ['low-mass-stars', 10]],
  77: [['neutron-stars', 95], ['low-mass-stars', 5]],
  78: [['neutron-stars', 95], ['low-mass-stars', 5]],
  79: [['neutron-stars', 95], ['low-mass-stars', 5]],
  80: [['low-mass-stars', 60], ['neutron-stars', 40]],
  81: [['low-mass-stars', 75], ['neutron-stars', 25]],
  82: [['low-mass-stars', 85], ['neutron-stars', 15]],
  83: [['low-mass-stars', 85], ['neutron-stars', 15]],
  84: [['decay-synthetic', 100]],
  85: [['decay-synthetic', 100]],
  86: [['decay-synthetic', 100]],
  87: [['decay-synthetic', 100]],
  88: [['decay-synthetic', 100]],
  89: [['decay-synthetic', 100]],
  90: [['neutron-stars', 100]],
  91: [['decay-synthetic', 100]],
  92: [['neutron-stars', 100]],
  93: [['decay-synthetic', 100]],
  94: [['decay-synthetic', 100]],
  95: [['decay-synthetic', 100]],
  96: [['decay-synthetic', 100]],
  97: [['decay-synthetic', 100]],
  98: [['decay-synthetic', 100]],
  99: [['decay-synthetic', 100]],
  100: [['decay-synthetic', 100]],
  101: [['decay-synthetic', 100]],
  102: [['decay-synthetic', 100]],
  103: [['decay-synthetic', 100]],
  104: [['decay-synthetic', 100]],
  105: [['decay-synthetic', 100]],
  106: [['decay-synthetic', 100]],
  107: [['decay-synthetic', 100]],
  108: [['decay-synthetic', 100]],
  109: [['decay-synthetic', 100]],
  110: [['decay-synthetic', 100]],
  111: [['decay-synthetic', 100]],
  112: [['decay-synthetic', 100]],
  113: [['decay-synthetic', 100]],
  114: [['decay-synthetic', 100]],
  115: [['decay-synthetic', 100]],
  116: [['decay-synthetic', 100]],
  117: [['decay-synthetic', 100]],
  118: [['decay-synthetic', 100]],
}

export const elementCosmicOrigins: ElementCosmicOrigin[] = Array.from({ length: 118 }, (_, index) => {
  const atomicNumber = index + 1
  const entries = rawShares[atomicNumber]
  if (!entries?.length) throw new Error(`Missing cosmic-origin record for element ${atomicNumber}`)
  const total = entries.reduce((sum, [, pct]) => sum + pct, 0)
  if (total !== 100) throw new Error(`Cosmic-origin shares for element ${atomicNumber} sum to ${total}, expected 100`)

  const shares: CosmicShare[] = entries.map(([origin, percent]) => ({ origin, percent }))
  const sourceIds =
    shares[0].origin === 'decay-synthetic'
      ? ['johnson-2019', 'nubase-2020']
      : atomicNumber <= 5
        ? ['johnson-2019']
        : ['johnson-2019', 'kobayashi-2020']

  return { atomicNumber, shares, sourceIds }
})

export const elementCosmicOriginByNumber = Object.fromEntries(
  elementCosmicOrigins.map((record) => [record.atomicNumber, record]),
) as Record<number, ElementCosmicOrigin>

export function cosmicGradient(shares: CosmicShare[]): string {
  if (shares.length === 1) return cosmicOriginMeta[shares[0].origin].color
  let cursor = 0
  const stops = shares.map(({ origin, percent }) => {
    const start = cursor
    cursor += percent
    const color = cosmicOriginMeta[origin].color
    return `${color} ${start}% ${cursor}%`
  })
  return `linear-gradient(135deg, ${stops.join(', ')})`
}
