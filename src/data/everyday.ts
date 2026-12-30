// Selected parts of example products. Elements can occur in alloys and compounds.
// Each group pairs symbols with the corresponding component in three languages.
export interface Product {
  name: string[]
  source: [string, string]
  parts: [symbols: string, en: string, sv: string, el: string][]
}
export const products: Product[] = [
  {
    name: ['Smartphone', 'Mobiltelefon', 'Κινητό τηλέφωνο'],
    source: ['https://pubs.usgs.gov/gip/0167/gip167.pdf', 'USGS'],
    parts: [
      ['Si Al K O', 'Cover glass', 'Skärmglas', 'Γυαλί οθόνης'],
      ['In Sn', 'Touchscreen coating', 'Ledande skärmskikt', 'Επίστρωση αφής'],
      ['Cu Au Ag', 'Electrical contacts and wiring', 'Kontakter och ledningar', 'Επαφές και καλώδια'],
      ['Ta', 'Capacitors', 'Kondensatorer', 'Πυκνωτές'],
      ['W', 'Vibration motor weight', 'Vibrationsmotor', 'Βάρος δόνησης'],
      ['Fe Nd B', 'Speaker magnets', 'Högtalarmagneter', 'Μαγνήτες ηχείου'],
      ['Li Co C', 'Rechargeable battery', 'Laddningsbart batteri', 'Επαναφορτιζόμενη μπαταρία'],
    ],
  },
  {
    name: ['Gasoline car', 'Bensinbil', 'Βενζινοκίνητο αυτοκίνητο'],
    source: ['https://store.usgs.gov/assets/yimages/PDF/205945.pdf', 'USGS'],
    parts: [
      ['Fe C Mn', 'Steel frame', 'Stålram', 'Χαλύβδινο πλαίσιο'],
      ['Zn', 'Galvanized steel coating', 'Ytskikt på galvaniserat stål', 'Επίστρωση χάλυβα'],
      ['Al Mg', 'Alloy wheels', 'Lättmetallfälgar', 'Ζάντες αλουμινίου'],
      ['Cu', 'Wiring harness', 'Kabelstam', 'Καλωδίωση'],
      ['Si Na Ca O', 'Windshield glass', 'Vindruta', 'Παρμπρίζ'],
      ['Pt Pd Rh', 'Catalytic converter', 'Katalysator', 'Καταλύτης'],
      ['Pb S H', 'Lead–acid battery', 'Blybatteri', 'Μπαταρία μολύβδου'],
    ],
  },
  {
    name: ['Rose gold wedding ring', 'Vigselring i roséguld', 'Βέρα από ροζ χρυσό'],
    source: ['https://www.gold.org/about-gold/about-gold-jewellery', 'World Gold Council'],
    parts: [
      ['Au', 'Gold makes up 75% of an 18-karat ring by mass', 'En 18-karatsring består till 75 viktprocent av guld', 'Το 75% της μάζας σε 18 καράτια είναι χρυσός'],
      ['Cu', 'Copper gives the alloy its pink color', 'Koppar ger legeringen dess rosa färg', 'Ο χαλκός δίνει το ροζ χρώμα'],
      ['Ag', 'Silver softens the red hue', 'Silver dämpar den röda tonen', 'Ο άργυρος απαλύνει την κόκκινη απόχρωση'],
    ],
  },
  {
    name: ['Li-ion battery (NMC)', 'Litiumjonbatteri (NMC)', 'Μπαταρία λιθίου (NMC)'],
    source: ['https://www.energy.gov/sites/default/files/2023-07/doe-critical-material-assessment_07312023.pdf', 'U.S. DOE'],
    parts: [
      ['Li Ni Mn Co O', 'Cathode material', 'Katodmaterial', 'Υλικό καθόδου'],
      ['C', 'Graphite anode', 'Grafitanod', 'Άνοδος γραφίτη'],
      ['Cu Al', 'Current collectors', 'Strömkollektorer', 'Συλλέκτες ρεύματος'],
      ['P F', 'Electrolyte salt (LiPF₆)', 'Elektrolytsalt (LiPF₆)', 'Άλας ηλεκτρολύτη (LiPF₆)'],
    ],
  },
]
