import type { LocalizedText } from './element-context-types'

export type CrystalStructure =
  | 'fcc'
  | 'bcc'
  | 'hcp'
  | 'dhcp'
  | 'diamond'
  | 'sc'
  | 'orthorhombic'
  | 'tetragonal'
  | 'rhombohedral'
  | 'monoclinic'
  | 'hexagonal'
  | 'cubic'
  | 'unknown'

export type MagneticOrder =
  | 'diamagnetic'
  | 'paramagnetic'
  | 'ferromagnetic'
  | 'antiferromagnetic'
  | 'unknown'

export interface ElementDensity {
  value: number
  unit: 'g/cm³' | 'g/L'
  note?: 'graphite' | 'white' | 'alpha' | 'beta'
}

export interface ElementPhysics {
  atomicNumber: number
  electronConfig: string
  ionizationEv: number | null
  meltingK: number | null
  meltingNote?: 'sublimes' | 'no-solid-1atm'
  boilingK: number | null
  density: ElementDensity | null
  crystal: CrystalStructure
  magnetism: MagneticOrder
  magneticCriticalK?: { kind: 'TC' | 'TN'; kelvin: number }
  superconductingTcK?: number
  debyeK?: number
  longestIsotope?: { symbol: string; halfLife: string; mode: string }
  phaseTransition?: LocalizedText
  sourceIds: string[]
}

export const elementPhysics: ElementPhysics[] = [
  {
    "atomicNumber": 1,
    "electronConfig": "1s¹",
    "ionizationEv": 13.598,
    "meltingK": 13.81,
    "boilingK": 20.28,
    "density": {
      "value": 0.08988,
      "unit": "g/L"
    },
    "crystal": "hcp",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Liquid–gas critical point at 33.19 K and 1.293 MPa; exhibits ortho–para nuclear spin isomerism at low temperatures.",
      "sv": "Kritisk punkt för vätska–gas vid 33,19 K och 1,293 MPa; uppvisar orto–para-kärnspinnisomerism vid låga temperaturer.",
      "el": "Κρίσιμο σημείο υγρού–αερίου στους 33,19 K και 1,293 MPa· εμφανίζει ορθο–παρα πυρηνική ισομέρεια σπιν σε χαμηλές θερμοκρασίες."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 2,
    "electronConfig": "1s²",
    "ionizationEv": 24.587,
    "meltingK": null,
    "meltingNote": "no-solid-1atm",
    "boilingK": 4.22,
    "density": {
      "value": 0.1785,
      "unit": "g/L"
    },
    "crystal": "hcp",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Does not solidify at 1 atm even at 0 K (requires ≥ 2.5 MPa). ⁴He undergoes a second-order superfluid λ-transition at 2.177 K; critical point at 5.19 K and 0.227 MPa.",
      "sv": "Stelnar inte vid 1 atm ens vid 0 K (kräver ≥ 2,5 MPa). ⁴He genomgår en andra ordningens supraflytande λ-övergång vid 2,177 K; kritisk punkt vid 5,19 K och 0,227 MPa.",
      "el": "Δεν στερεοποιείται σε 1 atm ούτε στους 0 K (απαιτεί ≥ 2,5 MPa). Το ⁴He υφίσταται υπερρευστή μετάβαση λ δεύτερης τάξης στους 2,177 K· κρίσιμο σημείο στους 5,19 K και 0,227 MPa."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 3,
    "electronConfig": "[He] 2s¹",
    "ionizationEv": 5.392,
    "meltingK": 453.65,
    "boilingK": 1615,
    "density": {
      "value": 0.534,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 4,
    "electronConfig": "[He] 2s²",
    "ionizationEv": 9.323,
    "meltingK": 1560,
    "boilingK": 2744,
    "density": {
      "value": 1.85,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "diamagnetic",
    "superconductingTcK": 0.026,
    "debyeK": 1440,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 5,
    "electronConfig": "[He] 2s² 2p¹",
    "ionizationEv": 8.298,
    "meltingK": 2348,
    "boilingK": 4273,
    "density": {
      "value": 2.37,
      "unit": "g/cm³"
    },
    "crystal": "rhombohedral",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 6,
    "electronConfig": "[He] 2s² 2p²",
    "ionizationEv": 11.26,
    "meltingK": null,
    "meltingNote": "sublimes",
    "boilingK": 3915,
    "density": {
      "value": 2.267,
      "unit": "g/cm³",
      "note": "graphite"
    },
    "crystal": "hexagonal",
    "magnetism": "diamagnetic",
    "debyeK": 2230,
    "phaseTransition": {
      "en": "Graphite sublimes at ~3915 K at 1 atm (triple point near 4600 K and 10.8 MPa). Diamond’s stiff lattice gives a very high Debye temperature (~2230 K), suppressing room-temperature heat capacity well below the Dulong–Petit limit.",
      "sv": "Grafit sublimerar vid ~3915 K vid 1 atm (trippelpunkt kring 4600 K och 10,8 MPa). Diamantens styva gitter ger en mycket hög Debyetemperatur (~2230 K), vilket sänker värmekapaciteten vid rumstemperatur långt under Dulong–Petits gräns.",
      "el": "Ο γραφίτης εξαχνώνεται περίπου στους 3915 K σε 1 atm (τριπλό σημείο κοντά στους 4600 K και 10,8 MPa). Το άκαμπτο πλέγμα του διαμαντιού δίνει πολύ υψηλή θερμοκρασία Debye (~2230 K), μειώνοντας τη θερμοχωρητικότητα δωματίου πολύ κάτω από το όριο Dulong–Petit."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 7,
    "electronConfig": "[He] 2s² 2p³",
    "ionizationEv": 14.534,
    "meltingK": 63.15,
    "boilingK": 77.36,
    "density": {
      "value": 1.251,
      "unit": "g/L"
    },
    "crystal": "hcp",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Liquid–gas critical point at 126.19 K and 3.39 MPa; solid N₂ transitions between cubic α-N₂ and hexagonal β-N₂ at 35.6 K.",
      "sv": "Kritisk punkt för vätska–gas vid 126,19 K och 3,39 MPa; fast N₂ övergår mellan kubiskt α-N₂ och hexagonalt β-N₂ vid 35,6 K.",
      "el": "Κρίσιμο σημείο υγρού–αερίου στους 126,19 K και 3,39 MPa· το στερεό N₂ μεταπίπτει μεταξύ κυβικού α-N₂ και εξαγωνικού β-N₂ στους 35,6 K."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 8,
    "electronConfig": "[He] 2s² 2p⁴",
    "ionizationEv": 13.618,
    "meltingK": 54.36,
    "boilingK": 90.2,
    "density": {
      "value": 1.429,
      "unit": "g/L"
    },
    "crystal": "monoclinic",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TN",
      "kelvin": 23.9
    },
    "phaseTransition": {
      "en": "Paramagnetic in gas and liquid phases due to two unpaired electrons; solid O₂ orders antiferromagnetically in the monoclinic α-phase below 23.9 K. Critical point at 154.58 K and 5.04 MPa.",
      "sv": "Paramagnetiskt i gas- och vätskefas tack vare två oparade elektroner; fast O₂ ordnas antiferromagnetiskt i monoklin α-fas under 23,9 K. Kritisk punkt vid 154,58 K och 5,04 MPa.",
      "el": "Παραμαγνητικό σε αέρια και υγρή φάση λόγω δύο ασύζευκτων ηλεκτρονίων· το στερεό O₂ διατάσσεται αντισιδηρομαγνητικά στη μονοκλινή α-φάση κάτω από 23,9 K. Κρίσιμο σημείο στους 154,58 K και 5,04 MPa."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 9,
    "electronConfig": "[He] 2s² 2p⁵",
    "ionizationEv": 17.423,
    "meltingK": 53.53,
    "boilingK": 85.03,
    "density": {
      "value": 1.696,
      "unit": "g/L"
    },
    "crystal": "monoclinic",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 10,
    "electronConfig": "[He] 2s² 2p⁶",
    "ionizationEv": 21.565,
    "meltingK": 24.56,
    "boilingK": 27.07,
    "density": {
      "value": 0.8999,
      "unit": "g/L"
    },
    "crystal": "fcc",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Liquid–gas critical point at 44.40 K and 2.76 MPa; narrow liquid range of only 2.5 K at 1 atm.",
      "sv": "Kritisk punkt för vätska–gas vid 44,40 K och 2,76 MPa; snävt vätskeintervall på bara 2,5 K vid 1 atm.",
      "el": "Κρίσιμο σημείο υγρού–αερίου στους 44,40 K και 2,76 MPa· στενό εύρος υγρής φάσης μόλις 2,5 K σε 1 atm."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 11,
    "electronConfig": "[Ne] 3s¹",
    "ionizationEv": 5.139,
    "meltingK": 370.95,
    "boilingK": 1156,
    "density": {
      "value": 0.97,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 12,
    "electronConfig": "[Ne] 3s²",
    "ionizationEv": 7.646,
    "meltingK": 923,
    "boilingK": 1363,
    "density": {
      "value": 1.74,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 13,
    "electronConfig": "[Ne] 3s² 3p¹",
    "ionizationEv": 5.986,
    "meltingK": 933.437,
    "boilingK": 2792,
    "density": {
      "value": 2.7,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "superconductingTcK": 1.18,
    "debyeK": 428,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 14,
    "electronConfig": "[Ne] 3s² 3p²",
    "ionizationEv": 8.152,
    "meltingK": 1687,
    "boilingK": 3538,
    "density": {
      "value": 2.33,
      "unit": "g/cm³"
    },
    "crystal": "diamond",
    "magnetism": "diamagnetic",
    "debyeK": 645,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 15,
    "electronConfig": "[Ne] 3s² 3p³",
    "ionizationEv": 10.487,
    "meltingK": 317.3,
    "boilingK": 553.65,
    "density": {
      "value": 1.82,
      "unit": "g/cm³",
      "note": "white"
    },
    "crystal": "cubic",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 16,
    "electronConfig": "[Ne] 3s² 3p⁴",
    "ionizationEv": 10.36,
    "meltingK": 388.36,
    "boilingK": 717.75,
    "density": {
      "value": 2.067,
      "unit": "g/cm³",
      "note": "alpha"
    },
    "crystal": "orthorhombic",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Transitions from orthorhombic α-sulfur to monoclinic β-sulfur at 368.4 K; molten sulfur undergoes a reversible ring-to-polymer λ-transition near 432 K that sharply increases viscosity.",
      "sv": "Övergår från ortorombiskt α-svavel till monoklint β-svavel vid 368,4 K; smält svavel genomgår en reversibel ring-till-polymer-λ-övergång kring 432 K som kraftigt ökar viskositeten.",
      "el": "Μεταπίπτει από ορθορομβικό α-θείο σε μονοκλινές β-θείο στους 368,4 K· το τηγμένο θείο υφίσταται αντιστρεπτή μετάβαση λ πολυμερισμού κοντά στους 432 K που αυξάνει απότομα το ιξώδες."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 17,
    "electronConfig": "[Ne] 3s² 3p⁵",
    "ionizationEv": 12.968,
    "meltingK": 171.65,
    "boilingK": 239.11,
    "density": {
      "value": 3.214,
      "unit": "g/L"
    },
    "crystal": "orthorhombic",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Liquid–gas critical point at 416.9 K and 7.71 MPa.",
      "sv": "Kritisk punkt för vätska–gas vid 416,9 K och 7,71 MPa.",
      "el": "Κρίσιμο σημείο υγρού–αερίου στους 416,9 K και 7,71 MPa."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 18,
    "electronConfig": "[Ne] 3s² 3p⁶",
    "ionizationEv": 15.76,
    "meltingK": 83.8,
    "boilingK": 87.3,
    "density": {
      "value": 1.784,
      "unit": "g/L"
    },
    "crystal": "fcc",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Liquid–gas critical point at 150.87 K and 4.89 MPa; narrow 3.5 K liquid window at 1 atm.",
      "sv": "Kritisk punkt för vätska–gas vid 150,87 K och 4,89 MPa; snävt vätskeintervall på 3,5 K vid 1 atm.",
      "el": "Κρίσιμο σημείο υγρού–αερίου στους 150,87 K και 4,89 MPa· στενό εύρος υγρής φάσης 3,5 K σε 1 atm."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 19,
    "electronConfig": "[Ar] 4s¹",
    "ionizationEv": 4.341,
    "meltingK": 336.53,
    "boilingK": 1032,
    "density": {
      "value": 0.89,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 20,
    "electronConfig": "[Ar] 4s²",
    "ionizationEv": 6.113,
    "meltingK": 1115,
    "boilingK": 1757,
    "density": {
      "value": 1.54,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 21,
    "electronConfig": "[Ar] 3d¹ 4s²",
    "ionizationEv": 6.561,
    "meltingK": 1814,
    "boilingK": 3109,
    "density": {
      "value": 2.99,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 22,
    "electronConfig": "[Ar] 3d² 4s²",
    "ionizationEv": 6.828,
    "meltingK": 1941,
    "boilingK": 3560,
    "density": {
      "value": 4.5,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "superconductingTcK": 0.39,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 23,
    "electronConfig": "[Ar] 3d³ 4s²",
    "ionizationEv": 6.746,
    "meltingK": 2183,
    "boilingK": 3680,
    "density": {
      "value": 6,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "superconductingTcK": 5.38,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 24,
    "electronConfig": "[Ar] 3d⁵ 4s¹",
    "ionizationEv": 6.767,
    "meltingK": 2180,
    "boilingK": 2944,
    "density": {
      "value": 7.15,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "antiferromagnetic",
    "magneticCriticalK": {
      "kind": "TN",
      "kelvin": 311
    },
    "phaseTransition": {
      "en": "Antiferromagnetic spin-density-wave state at room temperature, becoming paramagnetic above its Néel temperature of 311 K (38 °C).",
      "sv": "Antiferromagnetiskt spinntäthetsvågtillstånd vid rumstemperatur; blir paramagnetiskt över sin Néeltemperatur på 311 K (38 °C).",
      "el": "Αντισιδηρομαγνητική κατάσταση κύματος πυκνότητας σπιν σε θερμοκρασία δωματίου· γίνεται παραμαγνητικό πάνω από τη θερμοκρασία Néel των 311 K (38 °C)."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 25,
    "electronConfig": "[Ar] 3d⁵ 4s²",
    "ionizationEv": 7.434,
    "meltingK": 1519,
    "boilingK": 2334,
    "density": {
      "value": 7.3,
      "unit": "g/cm³"
    },
    "crystal": "cubic",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TN",
      "kelvin": 95
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 26,
    "electronConfig": "[Ar] 3d⁶ 4s²",
    "ionizationEv": 7.902,
    "meltingK": 1811,
    "boilingK": 3134,
    "density": {
      "value": 7.874,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "ferromagnetic",
    "magneticCriticalK": {
      "kind": "TC",
      "kelvin": 1043
    },
    "debyeK": 470,
    "phaseTransition": {
      "en": "Ferromagnetic below its Curie point (1043 K). Undergoes solid–solid structural transitions from bcc α-Fe to fcc γ-Fe at 1185 K and back to bcc δ-Fe at 1667 K.",
      "sv": "Ferromagnetiskt under sin Curiepunkt (1043 K). Genomgår fast–fast-strukturövergångar från bcc α-Fe till fcc γ-Fe vid 1185 K och tillbaka till bcc δ-Fe vid 1667 K.",
      "el": "Σιδηρομαγνητικό κάτω από το σημείο Curie (1043 K). Υφίσταται δομικές μεταβάσεις στερεού από bcc α-Fe σε fcc γ-Fe στους 1185 K και ξανά σε bcc δ-Fe στους 1667 K."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 27,
    "electronConfig": "[Ar] 3d⁷ 4s²",
    "ionizationEv": 7.881,
    "meltingK": 1768,
    "boilingK": 3200,
    "density": {
      "value": 8.86,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "ferromagnetic",
    "magneticCriticalK": {
      "kind": "TC",
      "kelvin": 1388
    },
    "phaseTransition": {
      "en": "Highest Curie temperature of any pure element (~1388 K); transforms from hcp α-Co to fcc β-Co near 695 K.",
      "sv": "Högsta Curietemperaturen av alla rena grundämnen (~1388 K); övergår från hcp α-Co till fcc β-Co kring 695 K.",
      "el": "Η υψηλότερη θερμοκρασία Curie από κάθε καθαρό στοιχείο (~1388 K)· μετασχηματίζεται από hcp α-Co σε fcc β-Co κοντά στους 695 K."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 28,
    "electronConfig": "[Ar] 3d⁸ 4s²",
    "ionizationEv": 7.64,
    "meltingK": 1728,
    "boilingK": 3186,
    "density": {
      "value": 8.912,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "ferromagnetic",
    "magneticCriticalK": {
      "kind": "TC",
      "kelvin": 627
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 29,
    "electronConfig": "[Ar] 3d¹⁰ 4s¹",
    "ionizationEv": 7.726,
    "meltingK": 1357.77,
    "boilingK": 2835,
    "density": {
      "value": 8.933,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "diamagnetic",
    "debyeK": 343,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 30,
    "electronConfig": "[Ar] 3d¹⁰ 4s²",
    "ionizationEv": 9.394,
    "meltingK": 692.68,
    "boilingK": 1180,
    "density": {
      "value": 7.134,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "diamagnetic",
    "superconductingTcK": 0.85,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 31,
    "electronConfig": "[Ar] 3d¹⁰ 4s² 4p¹",
    "ionizationEv": 5.999,
    "meltingK": 302.91,
    "boilingK": 2477,
    "density": {
      "value": 5.91,
      "unit": "g/cm³"
    },
    "crystal": "orthorhombic",
    "magnetism": "diamagnetic",
    "superconductingTcK": 1.08,
    "phaseTransition": {
      "en": "Melts at 302.91 K (29.76 °C) and expands by ~3.1% upon freezing—one of the few elements denser as a liquid than as a solid.",
      "sv": "Smälter vid 302,91 K (29,76 °C) och expanderar med ~3,1 % vid stelning – ett av få grundämnen med högre densitet som vätska än som fast ämne.",
      "el": "Τήκεται στους 302,91 K (29,76 °C) και διαστέλλεται κατά ~3,1% κατά την πήξη — ένα από τα λίγα στοιχεία πυκνότερα ως υγρό παρά ως στερεό."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 32,
    "electronConfig": "[Ar] 3d¹⁰ 4s² 4p²",
    "ionizationEv": 7.9,
    "meltingK": 1211.4,
    "boilingK": 3106,
    "density": {
      "value": 5.323,
      "unit": "g/cm³"
    },
    "crystal": "diamond",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 33,
    "electronConfig": "[Ar] 3d¹⁰ 4s² 4p³",
    "ionizationEv": 9.815,
    "meltingK": null,
    "meltingNote": "sublimes",
    "boilingK": 887,
    "density": {
      "value": 5.776,
      "unit": "g/cm³"
    },
    "crystal": "rhombohedral",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Sublimes directly to gas at 887 K (614 °C) at 1 atm; melts only under elevated pressure (triple point near 1090 K and 3.63 MPa).",
      "sv": "Sublimerar direkt till gas vid 887 K (614 °C) vid 1 atm; smälter endast vid förhöjt tryck (trippelpunkt kring 1090 K och 3,63 MPa).",
      "el": "Εξαχνώνεται απευθείας σε αέριο στους 887 K (614 °C) σε 1 atm· τήκεται μόνο υπό αυξημένη πίεση (τριπλό σημείο κοντά στους 1090 K και 3,63 MPa)."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 34,
    "electronConfig": "[Ar] 3d¹⁰ 4s² 4p⁴",
    "ionizationEv": 9.752,
    "meltingK": 493.65,
    "boilingK": 958,
    "density": {
      "value": 4.809,
      "unit": "g/cm³"
    },
    "crystal": "hexagonal",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 35,
    "electronConfig": "[Ar] 3d¹⁰ 4s² 4p⁵",
    "ionizationEv": 11.814,
    "meltingK": 265.95,
    "boilingK": 331.95,
    "density": {
      "value": 3.11,
      "unit": "g/cm³"
    },
    "crystal": "orthorhombic",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Liquid–gas critical point at 584.0 K and 10.3 MPa.",
      "sv": "Kritisk punkt för vätska–gas vid 584,0 K och 10,3 MPa.",
      "el": "Κρίσιμο σημείο υγρού–αερίου στους 584,0 K και 10,3 MPa."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 36,
    "electronConfig": "[Ar] 3d¹⁰ 4s² 4p⁶",
    "ionizationEv": 14,
    "meltingK": 115.79,
    "boilingK": 119.93,
    "density": {
      "value": 3.733,
      "unit": "g/L"
    },
    "crystal": "fcc",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Liquid–gas critical point at 209.41 K and 5.50 MPa.",
      "sv": "Kritisk punkt för vätska–gas vid 209,41 K och 5,50 MPa.",
      "el": "Κρίσιμο σημείο υγρού–αερίου στους 209,41 K και 5,50 MPa."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 37,
    "electronConfig": "[Kr] 5s¹",
    "ionizationEv": 4.177,
    "meltingK": 312.46,
    "boilingK": 961,
    "density": {
      "value": 1.53,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 38,
    "electronConfig": "[Kr] 5s²",
    "ionizationEv": 5.695,
    "meltingK": 1050,
    "boilingK": 1655,
    "density": {
      "value": 2.64,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 39,
    "electronConfig": "[Kr] 4d¹ 5s²",
    "ionizationEv": 6.217,
    "meltingK": 1795,
    "boilingK": 3618,
    "density": {
      "value": 4.47,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 40,
    "electronConfig": "[Kr] 4d² 5s²",
    "ionizationEv": 6.634,
    "meltingK": 2128,
    "boilingK": 4682,
    "density": {
      "value": 6.52,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "superconductingTcK": 0.61,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 41,
    "electronConfig": "[Kr] 4d⁴ 5s¹",
    "ionizationEv": 6.759,
    "meltingK": 2750,
    "boilingK": 5017,
    "density": {
      "value": 8.57,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "superconductingTcK": 9.26,
    "phaseTransition": {
      "en": "Highest ambient-pressure superconducting transition temperature (Tc = 9.26 K) of any pure chemical element; Type II elemental superconductor.",
      "sv": "Högsta supraledande övergångstemperaturen vid normalt tryck (Tc = 9,26 K) av alla rena grundämnen; typ II-supraledare.",
      "el": "Η υψηλότερη θερμοκρασία υπεραγώγιμης μετάβασης σε ατμοσφαιρική πίεση (Tc = 9,26 K) από κάθε καθαρό στοιχείο· στοιχειακός υπεραγωγός τύπου II."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 42,
    "electronConfig": "[Kr] 4d⁵ 5s¹",
    "ionizationEv": 7.092,
    "meltingK": 2896,
    "boilingK": 4912,
    "density": {
      "value": 10.2,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "superconductingTcK": 0.92,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 43,
    "electronConfig": "[Kr] 4d⁵ 5s²",
    "ionizationEv": 7.28,
    "meltingK": 2430,
    "boilingK": 4538,
    "density": {
      "value": 11,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "superconductingTcK": 7.77,
    "longestIsotope": {
      "symbol": "⁹⁸Tc / ⁹⁷Tc",
      "halfLife": "~4.2 × 10⁶ y",
      "mode": "β⁻ / ε"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 44,
    "electronConfig": "[Kr] 4d⁷ 5s¹",
    "ionizationEv": 7.361,
    "meltingK": 2607,
    "boilingK": 4423,
    "density": {
      "value": 12.1,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "superconductingTcK": 0.49,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 45,
    "electronConfig": "[Kr] 4d⁸ 5s¹",
    "ionizationEv": 7.459,
    "meltingK": 2237,
    "boilingK": 3968,
    "density": {
      "value": 12.4,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 46,
    "electronConfig": "[Kr] 4d¹⁰",
    "ionizationEv": 8.337,
    "meltingK": 1828.05,
    "boilingK": 3236,
    "density": {
      "value": 12,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 47,
    "electronConfig": "[Kr] 4d¹⁰ 5s¹",
    "ionizationEv": 7.576,
    "meltingK": 1234.93,
    "boilingK": 2435,
    "density": {
      "value": 10.5,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 48,
    "electronConfig": "[Kr] 4d¹⁰ 5s²",
    "ionizationEv": 8.994,
    "meltingK": 594.22,
    "boilingK": 1040,
    "density": {
      "value": 8.69,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "diamagnetic",
    "superconductingTcK": 0.52,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 49,
    "electronConfig": "[Kr] 4d¹⁰ 5s² 5p¹",
    "ionizationEv": 5.786,
    "meltingK": 429.75,
    "boilingK": 2345,
    "density": {
      "value": 7.31,
      "unit": "g/cm³"
    },
    "crystal": "tetragonal",
    "magnetism": "diamagnetic",
    "superconductingTcK": 3.41,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 50,
    "electronConfig": "[Kr] 4d¹⁰ 5s² 5p²",
    "ionizationEv": 7.344,
    "meltingK": 505.08,
    "boilingK": 2875,
    "density": {
      "value": 7.287,
      "unit": "g/cm³",
      "note": "beta"
    },
    "crystal": "tetragonal",
    "magnetism": "paramagnetic",
    "superconductingTcK": 3.72,
    "phaseTransition": {
      "en": "Undergoes a metal–semiconductor allotropic transition at 286.4 K (13.2 °C) between metallic tetragonal β-tin and semiconducting diamond-cubic α-tin (\"tin pest\").",
      "sv": "Genomgår en metall–halvledarövergång vid 286,4 K (13,2 °C) mellan metalliskt tetragonalt β-tenn och halvledande diamantkubiskt α-tenn (\"tennpest\").",
      "el": "Υφίσταται αλλοτροπική μετάβαση μετάλλου–ημιαγωγού στους 286,4 K (13,2 °C) μεταξύ μεταλλικού τετραγωνικού β-κασσιτέρου και ημιαγώγιμου κυβικού α-κασσιτέρου."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 51,
    "electronConfig": "[Kr] 4d¹⁰ 5s² 5p³",
    "ionizationEv": 8.64,
    "meltingK": 903.78,
    "boilingK": 1860,
    "density": {
      "value": 6.685,
      "unit": "g/cm³"
    },
    "crystal": "rhombohedral",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 52,
    "electronConfig": "[Kr] 4d¹⁰ 5s² 5p⁴",
    "ionizationEv": 9.01,
    "meltingK": 722.66,
    "boilingK": 1261,
    "density": {
      "value": 6.232,
      "unit": "g/cm³"
    },
    "crystal": "hexagonal",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 53,
    "electronConfig": "[Kr] 4d¹⁰ 5s² 5p⁵",
    "ionizationEv": 10.451,
    "meltingK": 386.85,
    "boilingK": 457.55,
    "density": {
      "value": 4.93,
      "unit": "g/cm³"
    },
    "crystal": "orthorhombic",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 54,
    "electronConfig": "[Kr] 4d¹⁰ 5s² 5p⁶",
    "ionizationEv": 12.13,
    "meltingK": 161.36,
    "boilingK": 165.03,
    "density": {
      "value": 5.887,
      "unit": "g/L"
    },
    "crystal": "fcc",
    "magnetism": "diamagnetic",
    "phaseTransition": {
      "en": "Liquid–gas critical point sits just below room temperature at 289.77 K (16.6 °C) and 5.84 MPa.",
      "sv": "Kritisk punkt för vätska–gas ligger strax under rumstemperatur vid 289,77 K (16,6 °C) och 5,84 MPa.",
      "el": "Το κρίσιμο σημείο υγρού–αερίου βρίσκεται λίγο κάτω από τη θερμοκρασία δωματίου, στους 289,77 K (16,6 °C) και 5,84 MPa."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 55,
    "electronConfig": "[Xe] 6s¹",
    "ionizationEv": 3.894,
    "meltingK": 301.59,
    "boilingK": 944,
    "density": {
      "value": 1.93,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 56,
    "electronConfig": "[Xe] 6s²",
    "ionizationEv": 5.212,
    "meltingK": 1000,
    "boilingK": 2170,
    "density": {
      "value": 3.62,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 57,
    "electronConfig": "[Xe] 5d¹ 6s²",
    "ionizationEv": 5.577,
    "meltingK": 1191,
    "boilingK": 3737,
    "density": {
      "value": 6.15,
      "unit": "g/cm³"
    },
    "crystal": "dhcp",
    "magnetism": "paramagnetic",
    "superconductingTcK": 4.9,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 58,
    "electronConfig": "[Xe] 4f¹ 5d¹ 6s²",
    "ionizationEv": 5.539,
    "meltingK": 1071,
    "boilingK": 3697,
    "density": {
      "value": 6.77,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 59,
    "electronConfig": "[Xe] 4f³ 6s²",
    "ionizationEv": 5.464,
    "meltingK": 1204,
    "boilingK": 3793,
    "density": {
      "value": 6.77,
      "unit": "g/cm³"
    },
    "crystal": "dhcp",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 60,
    "electronConfig": "[Xe] 4f⁴ 6s²",
    "ionizationEv": 5.525,
    "meltingK": 1294,
    "boilingK": 3347,
    "density": {
      "value": 7.01,
      "unit": "g/cm³"
    },
    "crystal": "dhcp",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TN",
      "kelvin": 19.9
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 61,
    "electronConfig": "[Xe] 4f⁵ 6s²",
    "ionizationEv": 5.55,
    "meltingK": 1315,
    "boilingK": 3273,
    "density": {
      "value": 7.26,
      "unit": "g/cm³"
    },
    "crystal": "dhcp",
    "magnetism": "paramagnetic",
    "longestIsotope": {
      "symbol": "¹⁴⁵Pm",
      "halfLife": "17.7 y",
      "mode": "ε"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 62,
    "electronConfig": "[Xe] 4f⁶ 6s²",
    "ionizationEv": 5.644,
    "meltingK": 1347,
    "boilingK": 2067,
    "density": {
      "value": 7.52,
      "unit": "g/cm³"
    },
    "crystal": "rhombohedral",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TN",
      "kelvin": 14
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 63,
    "electronConfig": "[Xe] 4f⁷ 6s²",
    "ionizationEv": 5.67,
    "meltingK": 1095,
    "boilingK": 1802,
    "density": {
      "value": 5.24,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TN",
      "kelvin": 90
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 64,
    "electronConfig": "[Xe] 4f⁷ 5d¹ 6s²",
    "ionizationEv": 6.15,
    "meltingK": 1586,
    "boilingK": 3546,
    "density": {
      "value": 7.9,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "ferromagnetic",
    "magneticCriticalK": {
      "kind": "TC",
      "kelvin": 293
    },
    "phaseTransition": {
      "en": "Ferromagnetic-to-paramagnetic Curie transition occurs right near room temperature (293 K / 20 °C), producing a strong magnetocaloric effect.",
      "sv": "Ferromagnetisk-till-paramagnetisk Curieövergång sker precis vid rumstemperatur (293 K / 20 °C), vilket ger en stark magnetokalorisk effekt.",
      "el": "Η σιδηρομαγνητική–παραμαγνητική μετάβαση Curie συμβαίνει ακριβώς κοντά στη θερμοκρασία δωματίου (293 K / 20 °C), προκαλώντας ισχυρό μαγνητοθερμιδικό φαινόμενο."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 65,
    "electronConfig": "[Xe] 4f⁹ 6s²",
    "ionizationEv": 5.864,
    "meltingK": 1629,
    "boilingK": 3503,
    "density": {
      "value": 8.23,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TC",
      "kelvin": 222
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 66,
    "electronConfig": "[Xe] 4f¹⁰ 6s²",
    "ionizationEv": 5.939,
    "meltingK": 1685,
    "boilingK": 2840,
    "density": {
      "value": 8.55,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TC",
      "kelvin": 85
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 67,
    "electronConfig": "[Xe] 4f¹¹ 6s²",
    "ionizationEv": 6.022,
    "meltingK": 1747,
    "boilingK": 2973,
    "density": {
      "value": 8.8,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TC",
      "kelvin": 20
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 68,
    "electronConfig": "[Xe] 4f¹² 6s²",
    "ionizationEv": 6.108,
    "meltingK": 1802,
    "boilingK": 3141,
    "density": {
      "value": 9.07,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TC",
      "kelvin": 32
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 69,
    "electronConfig": "[Xe] 4f¹³ 6s²",
    "ionizationEv": 6.184,
    "meltingK": 1818,
    "boilingK": 2223,
    "density": {
      "value": 9.32,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "magneticCriticalK": {
      "kind": "TC",
      "kelvin": 25
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 70,
    "electronConfig": "[Xe] 4f¹⁴ 6s²",
    "ionizationEv": 6.254,
    "meltingK": 1092,
    "boilingK": 1469,
    "density": {
      "value": 6.9,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 71,
    "electronConfig": "[Xe] 4f¹⁴ 5d¹ 6s²",
    "ionizationEv": 5.426,
    "meltingK": 1936,
    "boilingK": 3675,
    "density": {
      "value": 9.84,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 72,
    "electronConfig": "[Xe] 4f¹⁴ 5d² 6s²",
    "ionizationEv": 6.825,
    "meltingK": 2506,
    "boilingK": 4876,
    "density": {
      "value": 13.3,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "superconductingTcK": 0.13,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 73,
    "electronConfig": "[Xe] 4f¹⁴ 5d³ 6s²",
    "ionizationEv": 7.89,
    "meltingK": 3290,
    "boilingK": 5731,
    "density": {
      "value": 16.4,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "superconductingTcK": 4.48,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 74,
    "electronConfig": "[Xe] 4f¹⁴ 5d⁴ 6s²",
    "ionizationEv": 7.98,
    "meltingK": 3695,
    "boilingK": 5828,
    "density": {
      "value": 19.3,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "paramagnetic",
    "superconductingTcK": 0.015,
    "debyeK": 400,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 75,
    "electronConfig": "[Xe] 4f¹⁴ 5d⁵ 6s²",
    "ionizationEv": 7.88,
    "meltingK": 3459,
    "boilingK": 5869,
    "density": {
      "value": 20.8,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "superconductingTcK": 1.7,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 76,
    "electronConfig": "[Xe] 4f¹⁴ 5d⁶ 6s²",
    "ionizationEv": 8.7,
    "meltingK": 3306,
    "boilingK": 5285,
    "density": {
      "value": 22.57,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "paramagnetic",
    "superconductingTcK": 0.66,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 77,
    "electronConfig": "[Xe] 4f¹⁴ 5d⁷ 6s²",
    "ionizationEv": 9.1,
    "meltingK": 2719,
    "boilingK": 4701,
    "density": {
      "value": 22.42,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "superconductingTcK": 0.11,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 78,
    "electronConfig": "[Xe] 4f¹⁴ 5d⁹ 6s¹",
    "ionizationEv": 9,
    "meltingK": 2041.55,
    "boilingK": 4098,
    "density": {
      "value": 21.46,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 79,
    "electronConfig": "[Xe] 4f¹⁴ 5d¹⁰ 6s¹",
    "ionizationEv": 9.226,
    "meltingK": 1337.33,
    "boilingK": 3129,
    "density": {
      "value": 19.28,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "diamagnetic",
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 80,
    "electronConfig": "[Xe] 4f¹⁴ 5d¹⁰ 6s²",
    "ionizationEv": 10.438,
    "meltingK": 234.32,
    "boilingK": 629.88,
    "density": {
      "value": 13.53,
      "unit": "g/cm³"
    },
    "crystal": "rhombohedral",
    "magnetism": "diamagnetic",
    "superconductingTcK": 4.15,
    "phaseTransition": {
      "en": "First superconductor ever discovered (Kamerlingh Onnes, 1911; Tc = 4.15 K). Liquid–gas critical point at 1750 K and 172 MPa.",
      "sv": "Den första supraledaren som upptäcktes (Kamerlingh Onnes, 1911; Tc = 4,15 K). Kritisk punkt för vätska–gas vid 1750 K och 172 MPa.",
      "el": "Ο πρώτος υπεραγωγός που ανακαλύφθηκε ποτέ (Kamerlingh Onnes, 1911· Tc = 4,15 K). Κρίσιμο σημείο υγρού–αερίου στους 1750 K και 172 MPa."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 81,
    "electronConfig": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹",
    "ionizationEv": 6.108,
    "meltingK": 577,
    "boilingK": 1746,
    "density": {
      "value": 11.8,
      "unit": "g/cm³"
    },
    "crystal": "hcp",
    "magnetism": "diamagnetic",
    "superconductingTcK": 2.38,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 82,
    "electronConfig": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²",
    "ionizationEv": 7.417,
    "meltingK": 600.61,
    "boilingK": 2022,
    "density": {
      "value": 11.34,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "diamagnetic",
    "superconductingTcK": 7.2,
    "debyeK": 105,
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook"
    ]
  },
  {
    "atomicNumber": 83,
    "electronConfig": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³",
    "ionizationEv": 7.289,
    "meltingK": 544.55,
    "boilingK": 1837,
    "density": {
      "value": 9.807,
      "unit": "g/cm³"
    },
    "crystal": "rhombohedral",
    "magnetism": "diamagnetic",
    "longestIsotope": {
      "symbol": "²⁰⁹Bi",
      "halfLife": "2.01 × 10¹⁹ y",
      "mode": "α"
    },
    "phaseTransition": {
      "en": "Strongest diamagnetic natural element; expands by ~3.3% upon freezing.",
      "sv": "Det starkast diamagnetiska naturliga grundämnet; expanderar med ~3,3 % vid stelning.",
      "el": "Το ισχυρότερα διαμαγνητικό φυσικό στοιχείο· διαστέλλεται κατά ~3,3% κατά την πήξη."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 84,
    "electronConfig": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴",
    "ionizationEv": 8.417,
    "meltingK": 527,
    "boilingK": 1235,
    "density": {
      "value": 9.32,
      "unit": "g/cm³"
    },
    "crystal": "sc",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁰⁹Po",
      "halfLife": "124 y",
      "mode": "α"
    },
    "phaseTransition": {
      "en": "The only chemical element known to adopt a simple cubic crystal structure (α-Po) at ambient conditions.",
      "sv": "Det enda kända grundämnet som bildar en enkel kubisk kristallstruktur (α-Po) vid normala förhållanden.",
      "el": "Το μόνο γνωστό χημικό στοιχείο που υιοθετεί απλή κυβική κρυσταλλική δομή (α-Po) σε κανονικές συνθήκες."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 85,
    "electronConfig": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵",
    "ionizationEv": 9.318,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²¹⁰At",
      "halfLife": "8.1 h",
      "mode": "ε"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 86,
    "electronConfig": "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶",
    "ionizationEv": 10.745,
    "meltingK": 202,
    "boilingK": 211.45,
    "density": {
      "value": 9.73,
      "unit": "g/L"
    },
    "crystal": "fcc",
    "magnetism": "diamagnetic",
    "longestIsotope": {
      "symbol": "²²²Rn",
      "halfLife": "3.82 d",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 87,
    "electronConfig": "[Rn] 7s¹",
    "ionizationEv": 4.073,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²²³Fr",
      "halfLife": "22 min",
      "mode": "β⁻"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 88,
    "electronConfig": "[Rn] 7s²",
    "ionizationEv": 5.279,
    "meltingK": 973,
    "boilingK": 1413,
    "density": {
      "value": 5,
      "unit": "g/cm³"
    },
    "crystal": "bcc",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²²⁶Ra",
      "halfLife": "1600 y",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 89,
    "electronConfig": "[Rn] 6d¹ 7s²",
    "ionizationEv": 5.17,
    "meltingK": 1324,
    "boilingK": 3471,
    "density": {
      "value": 10.07,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²²⁷Ac",
      "halfLife": "21.8 y",
      "mode": "β⁻"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 90,
    "electronConfig": "[Rn] 6d² 7s²",
    "ionizationEv": 6.08,
    "meltingK": 2023,
    "boilingK": 5061,
    "density": {
      "value": 11.72,
      "unit": "g/cm³"
    },
    "crystal": "fcc",
    "magnetism": "paramagnetic",
    "superconductingTcK": 1.37,
    "longestIsotope": {
      "symbol": "²³²Th",
      "halfLife": "1.40 × 10¹⁰ y",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 91,
    "electronConfig": "[Rn] 5f² 6d¹ 7s²",
    "ionizationEv": 5.89,
    "meltingK": 1845,
    "boilingK": null,
    "density": {
      "value": 15.37,
      "unit": "g/cm³"
    },
    "crystal": "tetragonal",
    "magnetism": "paramagnetic",
    "superconductingTcK": 1.4,
    "longestIsotope": {
      "symbol": "²³¹Pa",
      "halfLife": "3.27 × 10⁴ y",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 92,
    "electronConfig": "[Rn] 5f³ 6d¹ 7s²",
    "ionizationEv": 6.194,
    "meltingK": 1408,
    "boilingK": 4404,
    "density": {
      "value": 18.95,
      "unit": "g/cm³"
    },
    "crystal": "orthorhombic",
    "magnetism": "paramagnetic",
    "longestIsotope": {
      "symbol": "²³⁸U",
      "halfLife": "4.47 × 10⁹ y",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 93,
    "electronConfig": "[Rn] 5f⁴ 6d¹ 7s²",
    "ionizationEv": 6.266,
    "meltingK": 917,
    "boilingK": 4175,
    "density": {
      "value": 20.25,
      "unit": "g/cm³"
    },
    "crystal": "orthorhombic",
    "magnetism": "paramagnetic",
    "longestIsotope": {
      "symbol": "²³⁷Np",
      "halfLife": "2.14 × 10⁶ y",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 94,
    "electronConfig": "[Rn] 5f⁶ 7s²",
    "ionizationEv": 6.06,
    "meltingK": 913,
    "boilingK": 3501,
    "density": {
      "value": 19.84,
      "unit": "g/cm³"
    },
    "crystal": "monoclinic",
    "magnetism": "paramagnetic",
    "longestIsotope": {
      "symbol": "²⁴⁴Pu",
      "halfLife": "8.13 × 10⁷ y",
      "mode": "α"
    },
    "phaseTransition": {
      "en": "Exhibits six distinct solid allotropes at ambient pressure (α through ε) with large density changes between phases, driven by 5f-electron correlation effects.",
      "sv": "Uppvisar sex olika fasta allotroper vid normalt tryck (α till ε) med stora densitetsförändringar mellan faserna, drivna av 5f-elektronkorrelationer.",
      "el": "Εμφανίζει έξι διακριτές στερεές αλλοτροπικές φάσεις σε ατμοσφαιρική πίεση (α έως ε) με μεγάλες μεταβολές πυκνότητας, λόγω συσχετίσεων των ηλεκτρονίων 5f."
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 95,
    "electronConfig": "[Rn] 5f⁷ 7s²",
    "ionizationEv": 5.993,
    "meltingK": 1449,
    "boilingK": 2284,
    "density": {
      "value": 13.69,
      "unit": "g/cm³"
    },
    "crystal": "dhcp",
    "magnetism": "paramagnetic",
    "superconductingTcK": 0.6,
    "longestIsotope": {
      "symbol": "²⁴³Am",
      "halfLife": "7364 y",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 96,
    "electronConfig": "[Rn] 5f⁷ 6d¹ 7s²",
    "ionizationEv": 6.02,
    "meltingK": 1618,
    "boilingK": 3400,
    "density": {
      "value": 13.51,
      "unit": "g/cm³"
    },
    "crystal": "dhcp",
    "magnetism": "paramagnetic",
    "longestIsotope": {
      "symbol": "²⁴⁷Cm",
      "halfLife": "1.56 × 10⁷ y",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 97,
    "electronConfig": "[Rn] 5f⁹ 7s²",
    "ionizationEv": 6.198,
    "meltingK": 1323,
    "boilingK": null,
    "density": {
      "value": 14,
      "unit": "g/cm³"
    },
    "crystal": "dhcp",
    "magnetism": "paramagnetic",
    "longestIsotope": {
      "symbol": "²⁴⁷Bk",
      "halfLife": "1380 y",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 98,
    "electronConfig": "[Rn] 5f¹⁰ 7s²",
    "ionizationEv": 6.282,
    "meltingK": 1173,
    "boilingK": null,
    "density": null,
    "crystal": "dhcp",
    "magnetism": "paramagnetic",
    "longestIsotope": {
      "symbol": "²⁵¹Cf",
      "halfLife": "898 y",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 99,
    "electronConfig": "[Rn] 5f¹¹ 7s²",
    "ionizationEv": 6.368,
    "meltingK": 1133,
    "boilingK": null,
    "density": null,
    "crystal": "fcc",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁵²Es",
      "halfLife": "472 d",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nist-webbook",
      "crc-handbook",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 100,
    "electronConfig": "[Rn] 5f¹² 7s²",
    "ionizationEv": 6.5,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁵⁷Fm",
      "halfLife": "100.5 d",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 101,
    "electronConfig": "[Rn] 5f¹³ 7s²",
    "ionizationEv": 6.58,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁵⁸Md",
      "halfLife": "51.6 d",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 102,
    "electronConfig": "[Rn] 5f¹⁴ 7s²",
    "ionizationEv": 6.626,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁵⁹No",
      "halfLife": "58 min",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020"
    ]
  },
  {
    "atomicNumber": 103,
    "electronConfig": "[Rn] 5f¹⁴ 7s² 7p¹ (pred.)",
    "ionizationEv": 4.96,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁶⁶Lr",
      "halfLife": "22 h",
      "mode": "SF"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "sato-2015"
    ]
  },
  {
    "atomicNumber": 104,
    "electronConfig": "[Rn] 5f¹⁴ 6d² 7s² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁶⁷Rf",
      "halfLife": "2.5 h",
      "mode": "SF"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 105,
    "electronConfig": "[Rn] 5f¹⁴ 6d³ 7s² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁶⁸Db",
      "halfLife": "29 h",
      "mode": "SF"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 106,
    "electronConfig": "[Rn] 5f¹⁴ 6d⁴ 7s² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁶⁹Sg",
      "halfLife": "5 min",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 107,
    "electronConfig": "[Rn] 5f¹⁴ 6d⁵ 7s² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁷⁰Bh",
      "halfLife": "3.8 min",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 108,
    "electronConfig": "[Rn] 5f¹⁴ 6d⁶ 7s² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁶⁹Hs",
      "halfLife": "15 s",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 109,
    "electronConfig": "[Rn] 5f¹⁴ 6d⁷ 7s² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁷⁷Mt",
      "halfLife": "9 s",
      "mode": "SF"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 110,
    "electronConfig": "[Rn] 5f¹⁴ 6d⁸ 7s² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁸¹Ds",
      "halfLife": "14 s",
      "mode": "SF / α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 111,
    "electronConfig": "[Rn] 5f¹⁴ 6d⁹ 7s² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁸²Rg",
      "halfLife": "130 s",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 112,
    "electronConfig": "[Rn] 5f¹⁴ 6d¹⁰ 7s² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁸⁵Cn",
      "halfLife": "30 s",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 113,
    "electronConfig": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹ (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁸⁶Nh",
      "halfLife": "12 s",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 114,
    "electronConfig": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p² (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁸⁹Fl",
      "halfLife": "2.1 s",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 115,
    "electronConfig": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³ (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁹⁰Mc",
      "halfLife": "840 ms",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 116,
    "electronConfig": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴ (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁹³Lv",
      "halfLife": "70 ms",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 117,
    "electronConfig": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵ (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁹⁴Ts",
      "halfLife": "70 ms",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  },
  {
    "atomicNumber": 118,
    "electronConfig": "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶ (pred.)",
    "ionizationEv": null,
    "meltingK": null,
    "boilingK": null,
    "density": null,
    "crystal": "unknown",
    "magnetism": "unknown",
    "longestIsotope": {
      "symbol": "²⁹⁴Og",
      "halfLife": "0.7 ms",
      "mode": "α"
    },
    "sourceIds": [
      "nist-asd",
      "nubase-2020",
      "schwerdtfeger-2020"
    ]
  }
]

if (elementPhysics.length !== 118) {
  throw new Error(`Expected 118 element-physics records, received ${elementPhysics.length}`)
}

export const elementPhysicsByNumber = Object.fromEntries(
  elementPhysics.map((record) => [record.atomicNumber, record]),
) as Record<number, ElementPhysics>

// Simplified phases at 1 atm. The tabulated transition temperature is the
// start of the hotter phase. A missing boiling point leaves that interval unknown.
export function phaseAt(n: number, k: number) {
  const { meltingK, boilingK, meltingNote } = elementPhysicsByNumber[n]
  if (boilingK !== null && k >= boilingK) return 'Gas'
  if (meltingNote === 'sublimes' || (meltingK !== null && k < meltingK)) return 'Solid'
  if (boilingK !== null && (meltingK !== null || meltingNote === 'no-solid-1atm')) return 'Liquid'
  return 'Unknown'
}
