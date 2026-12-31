import { type Joint, anatomy, type Part } from './muscleData.ts'
import { tr } from './ui'

export const atlasTitle = 'Muscles in motion|Muskler i rörelse|Μύες σε κίνηση'
export const collection = 'Muscle atlas|Muskelatlas|Άτλας μυών'
export const concise = 'muscles & sections|muskler och delar|μύες και μοίρες'
export const movementCount = 'movements|rörelser|κινήσεις'
export const shorter = 'Shorter|Kortare|Πιο κοντός'
export const longer = 'Longer|Längre|Πιο μακρύς'
export const neutral = 'Near start|Nära start|Κοντά στην αρχή'

// Each pair describes the positive and negative directions of a modeled axis.
const verbs: Record<Exclude<Joint, 'hinge'>, [string, string]> = {
  neck: ['Bend neck forward|Böj nacken framåt|Κάμψη αυχένα', 'Look up|Titta upp|Έκταση αυχένα'],
  tilt: [
    'Tilt to same side|Luta åt samma sida|Κλίση στην ίδια πλευρά',
    'Tilt to opposite side|Luta åt motsatt sida|Κλίση στην άλλη πλευρά',
  ],
  turn: [
    'Turn head to same side|Vrid huvudet åt samma sida|Στροφή κεφαλιού στην ίδια πλευρά',
    'Turn head to opposite side|Vrid huvudet åt motsatt sida|Στροφή κεφαλιού στην άλλη πλευρά',
  ],
  spine: [
    'Bend trunk forward|Böj bålen framåt|Κάμψη κορμού',
    'Straighten trunk|Räta upp bålen|Έκταση κορμού',
  ],
  bend: [
    'Bend to same side|Böj åt samma sida|Κάμψη στην ίδια πλευρά',
    'Bend to opposite side|Böj åt motsatt sida|Κάμψη στην άλλη πλευρά',
  ],
  twist: [
    'Turn trunk to same side|Vrid bålen åt samma sida|Στροφή κορμού στην ίδια πλευρά',
    'Turn trunk to opposite side|Vrid bålen åt motsatt sida|Στροφή κορμού στην άλλη πλευρά',
  ],
  shrug: [
    'Lift shoulder blade|Höj skulderbladet|Ανύψωση ωμοπλάτης',
    'Lower shoulder blade|Sänk skulderbladet|Κατάσπαση ωμοπλάτης',
  ],
  reach: [
    'Slide shoulder blade forward|För skulderbladet framåt|Προβολή ωμοπλάτης',
    'Draw shoulder blade back|Dra skulderbladet bakåt|Σύγκλιση ωμοπλάτης',
  ],
  arm: ['Raise arm forward|Lyft armen framåt|Κάμψη ώμου', 'Move arm back|För armen bakåt|Έκταση ώμου'],
  spread: [
    'Raise arm sideways|Lyft armen åt sidan|Απαγωγή ώμου',
    'Draw arm toward body|För in armen|Προσαγωγή ώμου',
  ],
  sweep: [
    'Bring arms together in front|För ihop armarna framåt|Οριζόντια προσαγωγή ώμου',
    'Open arms sideways|Öppna armarna åt sidorna|Οριζόντια απαγωγή ώμου',
  ],
  rotate: [
    'Turn upper arm outward|Vrid överarmen utåt|Έξω στροφή ώμου',
    'Turn upper arm inward|Vrid överarmen inåt|Έσω στροφή ώμου',
  ],
  elbow: ['Bend elbow|Böj armbågen|Κάμψη αγκώνα', 'Straighten elbow|Sträck armbågen|Έκταση αγκώνα'],
  palm: ['Turn palm down|Vänd handflatan nedåt|Πρηνισμός', 'Turn palm up|Vänd handflatan uppåt|Υπτιασμός'],
  wrist: ['Flex wrist|Böj handleden|Κάμψη καρπού', 'Extend wrist|Sträck handleden|Έκταση καρπού'],
  deviate: [
    'Bend wrist toward thumb|Böj handleden mot tummen|Κερκιδική απόκλιση',
    'Bend wrist toward little finger|Böj handleden mot lillfingret|Ωλένια απόκλιση',
  ],
  thumb: ['Bend thumb|Böj tummen|Κάμψη αντίχειρα', 'Straighten thumb|Sträck tummen|Έκταση αντίχειρα'],
  grip: ['Bend fingers|Böj fingrarna|Κάμψη δακτύλων', 'Straighten fingers|Sträck fingrarna|Έκταση δακτύλων'],
  hip: ['Lift thigh forward|Lyft låret framåt|Κάμψη ισχίου', 'Draw thigh back|För låret bakåt|Έκταση ισχίου'],
  out: [
    'Move thigh outward|För låret utåt|Απαγωγή ισχίου',
    'Draw thigh inward|För låret inåt|Προσαγωγή ισχίου',
  ],
  swivel: [
    'Turn thigh outward|Vrid låret utåt|Έξω στροφή ισχίου',
    'Turn thigh inward|Vrid låret inåt|Έσω στροφή ισχίου',
  ],
  knee: ['Bend knee|Böj knät|Κάμψη γόνατος', 'Straighten knee|Sträck knät|Έκταση γόνατος'],
  ankle: ['Lift forefoot|Lyft framfoten|Ραχιαία κάμψη', 'Point foot|Sträck foten|Πελματιαία κάμψη'],
  roll: [
    'Turn sole inward|Vrid sulan inåt|Αναστροφή πέλματος',
    'Turn sole outward|Vrid sulan utåt|Εκστροφή πέλματος',
  ],
  toes: ['Extend toes|Sträck tårna|Έκταση δακτύλων ποδιού', 'Curl toes|Böj tårna|Κάμψη δακτύλων ποδιού'],
}
const precise: Partial<Record<Part, string>> = {
  ei: 'Extend index finger|Sträck pekfingret|Έκταση δείκτη',
  edm: 'Extend little finger|Sträck lillfingret|Έκταση μικρού δακτύλου',
  fdm: 'Bend little finger|Böj lillfingret|Κάμψη μικρού δακτύλου',
  ehl: 'Extend big toe|Sträck stortån|Έκταση μεγάλου δακτύλου',
  ehb: 'Extend big toe|Sträck stortån|Έκταση μεγάλου δακτύλου',
  fhl: 'Bend big toe|Böj stortån|Κάμψη μεγάλου δακτύλου',
  fhb: 'Bend big toe|Böj stortån|Κάμψη μεγάλου δακτύλου',
}
export function actionsFor(part: Part) {
  return Object.entries(anatomy[part].actions).map(([k, val]) => {
    const label = precise[part]
    if (label && (k === 'grip' || k === 'toes')) return tr(label)
    return tr(verbs[k as keyof typeof verbs][Number(val < 0)])
  })
}
const families: [Part[], string][] = [
  [['rectus', 'vastMed', 'vastLat', 'vastInt'], 'quadriceps quads framsida lår τετρακέφαλος'],
  [['bicepsF', 'bicepsFS', 'semitend', 'semimem'], 'hamstrings baksida lår οπίσθιοι μηριαίοι'],
  [['gluteMax', 'gluteMed', 'gluteMin'], 'glutes buttocks säte skinka γλουτιαίοι'],
  [['pec', 'pecMinor'], 'pecs chest bröstmuskler θωρακικός'],
  [['gastro', 'soleus', 'plantaris'], 'calf calves vad vadmuskel γάμπα'],
  [['abs', 'oblique', 'innerOblique'], 'abs core abdominals mage κοιλιακοί'],
  [['spinalis', 'iliocostalis', 'longissimus'], 'erector spinae ryggsträckare'],
  [['biceps'], 'bicep biceps δικέφαλος'],
  [['deltF', 'deltM', 'deltB'], 'delts deltoideus δελτοειδής'],
  [
    ['supraspinatus', 'infraspinatus', 'subscapularis', 'teresMin'],
    'rotator cuff rotatorkuff στροφικό πέταλο',
  ],
  [['psoas', 'iliacus'], 'iliopsoas hip flexors höftböjare λαγονοψοΐτης'],
  [['trapU', 'trapM', 'trapL'], 'traps trapezius'],
  [['trapU', 'trapM', 'trapL', 'rhomboid', 'rhomboidS'], 'upper back övre rygg άνω πλάτη'],
  [['rhomboid', 'rhomboidS'], 'rhomboids rombmuskler ρομβοειδείς'],
  [['spinalis', 'iliocostalis', 'longissimus', 'multifidus', 'ql'], 'lower back lumbar ländrygg μέση'],
  [['lats'], 'lats breda ryggmuskeln πλατύς ραχιαίος'],
]
export const aliases = (id: Part) =>
  families
    .filter(([group]) => group.includes(id))
    .map(([, s]) => s)
    .join(' ')
export const referencePages = [
  [
    '11-3-axial-muscles-of-the-head-neck-and-back',
    'Head, neck & back|Huvud, nacke och rygg|Κεφάλι, αυχένας και πλάτη',
  ],
  [
    '11-4-axial-muscles-of-the-abdominal-wall-and-thorax',
    'Abdomen & thorax|Buk och bröstkorg|Κοιλιά και θώρακας',
  ],
  ['11-5-muscles-of-the-pectoral-girdle-and-upper-limbs', 'Upper limb|Övre extremiteten|Άνω άκρο'],
  [
    '11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs',
    'Lower limb|Nedre extremiteten|Κάτω άκρο',
  ],
  ['10-4-nervous-system-control-of-muscle-tension', 'Muscle tension|Muskelspänning|Μυϊκή τάση'],
]
