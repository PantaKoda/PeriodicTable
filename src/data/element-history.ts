import { contextSourceById } from './context-sources'
import { elements } from './elements'
import type { LocalizedText } from './element-context-types'

interface ElementHistory {
  period: string | null
  credit: string | null
  story: LocalizedText
  sourceIds: string[]
}

// The period can cover multiple stages, from the first observation to confirmation.
// Elements known in antiquity have neither a recorded discovery year nor a named discoverer.
function entry(
  period: string | null,
  credit: string | null,
  story: LocalizedText,
  ...additionalSources: string[]
): ElementHistory {
  return { period, credit, story, sourceIds: ['rsc', ...additionalSources] }
}

export const historyBySymbol: Record<string, ElementHistory> = {
  H: entry('1766', 'Henry Cavendish', {
    en: 'Cavendish studied a gas he called “inflammable air”. When it burned, water appeared. That clue helped overturn the idea that water was an element.',
    sv: 'Cavendish studerade en gas som han kallade ”brännbar luft”. När gasen brann bildades vatten. Det bidrog till att kullkasta idén att vatten var ett grundämne.',
    el: 'Ο Cavendish μελέτησε ένα αέριο που ονόμασε «εύφλεκτο αέρα». Η καύση του παρήγε νερό, εύρημα που έθεσε υπό αμφισβήτηση την ιδέα ότι το νερό ήταν στοιχείο.',
  }),
  He: entry('1868', 'Pierre Janssen · Norman Lockyer', {
    en: 'A yellow line in sunlight gave helium away. In 1895 William Ramsay in London and, independently, Per Teodor Cleve and Nils Langlet in Uppsala isolated it on Earth.',
    sv: 'En gul linje i solljusets spektrum avslöjade helium. År 1895 isolerade William Ramsay i London och, oberoende av honom, Per Teodor Cleve och Nils Langlet i Uppsala gasen på jorden.',
    el: 'Μια κίτρινη γραμμή στο ηλιακό φάσμα πρόδωσε το ήλιο. Το 1895 το απομόνωσαν στη Γη ο William Ramsay στο Λονδίνο και, ανεξάρτητα, οι Per Teodor Cleve και Nils Langlet στην Ουψάλα.',
  }),
  Li: entry('1817', 'Johan August Arfwedson', {
    en: 'Arfwedson traced lithium to petalite from the Swedish island of Utö. Its name comes from the Greek word for stone.',
    sv: 'Arfwedson hittade litium i petalit från Utö i Stockholms skärgård. Namnet kommer från det grekiska ordet för sten.',
    el: 'Ο Arfwedson εντόπισε το λίθιο σε πεταλίτη από το σουηδικό νησί Utö. Το όνομα προέρχεται από τη λέξη «λίθος».',
  }),
  Be: entry('1797–1798', 'Nicolas-Louis Vauquelin', {
    en: 'Vauquelin found the same unfamiliar oxide in beryl and emerald. He announced it in 1798. The metal itself eluded chemists for another 30 years.',
    sv: 'Vauquelin fann samma okända oxid i beryll och smaragd. Han meddelade fyndet 1798. Det tog ytterligare 30 år att isolera metallen.',
    el: 'Ο Vauquelin βρήκε το ίδιο άγνωστο οξείδιο στη βήρυλλο και στο σμαράγδι. Ανακοίνωσε το εύρημα το 1798. Χρειάστηκαν άλλα 30 χρόνια για να απομονωθεί το μέταλλο.',
  }),
  B: entry('1808', 'Joseph Louis Gay-Lussac · Louis Jacques Thénard · Humphry Davy', {
    en: 'The Paris pair and Davy in London obtained boron independently. Impurities in both samples hid just how different pure boron would look and behave.',
    sv: 'Duon i Paris och Davy i London fick fram bor oberoende av varandra. Föroreningar i båda proven dolde hur annorlunda rent bor skulle visa sig vara.',
    el: 'Οι δύο χημικοί στο Παρίσι και ο Davy στο Λονδίνο παρήγαγαν βόριο ανεξάρτητα. Οι προσμείξεις και στα δύο δείγματα έκρυβαν τις ιδιότητες του καθαρού βορίου.',
  }),
  C: entry(null, null, {
    en: 'People made charcoal in prehistoric times. In 1796 Smithson Tennant showed that a burning diamond yielded carbon dioxide, revealing its kinship with charcoal.',
    sv: 'Redan under förhistorisk tid framställde människor träkol. År 1796 visade Smithson Tennant att en diamant som brann gav koldioxid och avslöjade därmed släktskapet med träkol.',
    el: 'Οι άνθρωποι έφτιαχναν ξυλοκάρβουνο από την προϊστορία. Το 1796 ο Smithson Tennant έδειξε ότι η καύση ενός διαμαντιού παρήγε διοξείδιο του άνθρακα, αποκαλύπτοντας τη συγγένειά του με το κάρβουνο.',
  }),
  N: entry('1772', 'Daniel Rutherford', {
    en: 'Rutherford described the gas left after removing oxygen and carbon dioxide from air in his Edinburgh doctoral thesis. A candle went out in it.',
    sv: 'I sin doktorsavhandling i Edinburgh beskrev Rutherford gasen som återstod när syre och koldioxid tagits bort ur luft. Ett ljus slocknade i gasen.',
    el: 'Στη διατριβή του στο Εδιμβούργο ο Rutherford περιέγραψε το αέριο που απέμενε όταν αφαιρούσε το οξυγόνο και το διοξείδιο του άνθρακα από τον αέρα. Μέσα του ένα κερί έσβηνε.',
  }),
  O: entry('1771–1774', 'Carl Wilhelm Scheele · Joseph Priestley', {
    en: 'Scheele made oxygen first, but Priestley published first. Antoine Lavoisier explained its role in combustion and gave it a name that means “acid former”.',
    sv: 'Scheele framställde syre först, men Priestley publicerade först. Antoine Lavoisier förklarade syrets roll vid förbränning och gav det ett namn som betyder ”syrabildare”.',
    el: 'Ο Scheele παρήγαγε πρώτος οξυγόνο, όμως ο Priestley δημοσίευσε πρώτος. Ο Antoine Lavoisier εξήγησε τον ρόλο του στην καύση και του έδωσε όνομα που σημαίνει «αυτό που γεννά οξέα».',
  }),
  F: entry('1886', 'Henri Moissan', {
    en: 'For decades fluorine defeated attempts to collect it. In one earlier experiment the gas reacted with the apparatus itself. Moissan finally isolated it by electrolysis.',
    sv: 'I årtionden misslyckades försöken att samla in fluor. Vid ett försök reagerade gasen med själva utrustningen. Moissan lyckades till slut isolera den genom elektrolys.',
    el: 'Για δεκαετίες οι προσπάθειες συλλογής του φθορίου απέτυχαν. Σε ένα πείραμα το αέριο αντέδρασε με την ίδια τη συσκευή. Ο Moissan τελικά το απομόνωσε με ηλεκτρόλυση.',
  }),
  Ne: entry('1898', 'William Ramsay · Morris Travers', {
    en: 'The first sample lit up a tube in a startling shade of red. The glow of a neon sign was familiar to its discoverers long before it lit up city streets.',
    sv: 'Det första provet fick ett rör att lysa intensivt rött. Upptäckarna såg neonskyltens karakteristiska sken långt innan det lyste upp stadens gator.',
    el: 'Το πρώτο δείγμα φώτισε έναν σωλήνα με εντυπωσιακό κόκκινο φως. Οι δύο ερευνητές είδαν τη λάμψη των επιγραφών νέον πολύ πριν φωτίσει τους δρόμους των πόλεων.',
  }),
  Na: entry('1807', 'Humphry Davy', {
    en: 'In London, Davy coaxed tiny beads of metal out of caustic soda with electricity. It took a stronger current than his recent experiment with potassium.',
    sv: 'I London fick Davy fram små metallkulor ur kaustiksoda med elektricitet. Det krävdes starkare ström än i hans tidigare försök med kalium.',
    el: 'Στο Λονδίνο ο Davy πήρε μικρά σφαιρίδια μετάλλου από καυστική σόδα με ηλεκτρισμό. Χρειάστηκε ισχυρότερο ρεύμα από ό,τι στο προηγούμενο πείραμά του με κάλιο.',
  }),
  Mg: entry('1755', 'Joseph Black', {
    en: 'Black showed that magnesia was distinct from lime. More than half a century passed before Humphry Davy obtained the metal in 1808.',
    sv: 'Black visade att magnesia skilde sig från kalk. Det dröjde över ett halvt sekel innan Humphry Davy fick fram metallen 1808.',
    el: 'Ο Black έδειξε ότι η μαγνησία διέφερε από τον ασβέστη. Πέρασε πάνω από μισός αιώνας μέχρι να απομονώσει ο Humphry Davy το μέταλλο το 1808.',
  }),
  Al: entry('1825', 'Hans Christian Ørsted', {
    en: 'Ørsted obtained an impure sample in Copenhagen. Two years later Friedrich Wöhler improved the method and produced much purer aluminium.',
    sv: 'Ørsted fick fram ett orent prov i Köpenhamn. Två år senare förbättrade Friedrich Wöhler metoden och framställde betydligt renare aluminium.',
    el: 'Ο Ørsted πήρε ένα ακάθαρτο δείγμα στην Κοπεγχάγη. Δύο χρόνια αργότερα ο Friedrich Wöhler βελτίωσε τη μέθοδο και παρήγαγε πολύ καθαρότερο αργίλιο.',
  }),
  Si: entry('1824', 'Jöns Jacob Berzelius', {
    en: 'Stoneworkers had used silicon compounds for millennia. In Stockholm, Berzelius finally obtained the element as a powder. The name silicon recalls the Latin word for flint.',
    sv: 'Människor hade använt kiselföreningar i stenverktyg i årtusenden när Berzelius i Stockholm fick fram grundämnet som pulver. Det engelska namnet silicon kommer från latinets ord för flinta.',
    el: 'Οι άνθρωποι χρησιμοποιούσαν ενώσεις του πυριτίου σε λίθινα εργαλεία επί χιλιετίες. Στη Στοκχόλμη ο Berzelius απομόνωσε το στοιχείο σε σκόνη. Το αγγλικό silicon προέρχεται από τη λατινική λέξη για τον πυριτόλιθο.',
  }),
  P: entry('1669', 'Hennig Brand', {
    en: 'The Hamburg alchemist was looking for a way to make gold. His experiments with urine yielded something quite different—a substance that glowed in the dark.',
    sv: 'Alkemisten i Hamburg sökte ett sätt att göra guld. Hans experiment med urin gav en helt annan skatt, ett ämne som lyste i mörkret.',
    el: 'Ο αλχημιστής από το Αμβούργο αναζητούσε τρόπο να φτιάξει χρυσό. Τα πειράματά του με ούρα έδωσαν μια απρόσμενη ουσία που έλαμπε στο σκοτάδι.',
  }),
  S: entry(null, null, {
    en: 'Sulfur was familiar to ancient peoples. As late as 1808, an impure sample convinced Humphry Davy that it contained hydrogen. Experiments the next year settled the question.',
    sv: 'Svavel var känt redan under antiken. Så sent som 1808 fick ett orent prov Humphry Davy att tro att svavel innehöll väte. Nya försök året därpå avgjorde saken.',
    el: 'Το θείο ήταν γνωστό στην αρχαιότητα. Ακόμη και το 1808, ένα ακάθαρτο δείγμα έπεισε τον Humphry Davy ότι περιείχε υδρογόνο. Νέα πειράματα την επόμενη χρονιά έλυσαν το ζήτημα.',
  }),
  Cl: entry('1774', 'Carl Wilhelm Scheele', {
    en: 'Scheele produced a greenish-yellow gas and thought it was a compound. In 1810 Humphry Davy argued it was an element and named it after its color.',
    sv: 'Scheele framställde en gulgrön gas som han trodde var en förening. År 1810 hävdade Humphry Davy att den var ett grundämne och gav den namn efter färgen.',
    el: 'Ο Scheele παρήγαγε ένα κιτρινοπράσινο αέριο που θεώρησε ένωση. Το 1810 ο Humphry Davy υποστήριξε ότι ήταν στοιχείο και το ονόμασε από το χρώμα του.',
  }),
  Ar: entry('1894', 'Lord Rayleigh · William Ramsay', {
    en: 'Nitrogen from air weighed a little more than nitrogen made from compounds. That tiny discrepancy led the pair to an unsuspected gas hiding in the atmosphere.',
    sv: 'Kväve ur luft vägde lite mer än samma volym kväve ur kemiska föreningar. Den lilla skillnaden ledde forskarna till en okänd gas i atmosfären.',
    el: 'Το άζωτο από τον αέρα ζύγιζε λίγο περισσότερο από ίσο όγκο αζώτου από χημικές ενώσεις. Η μικρή διαφορά οδήγησε τους δύο ερευνητές σε ένα άγνωστο αέριο της ατμόσφαιρας.',
  }),
  K: entry('1807', 'Humphry Davy', {
    en: 'Davy saw little globules of metal appear as he passed electricity through caustic potash. The silvery beads burned with a lilac flame.',
    sv: 'Davy såg små metallkulor bildas när han ledde ström genom kalilut. De silverglänsande kulorna brann med en lila låga.',
    el: 'Ο Davy είδε μικρά μεταλλικά σφαιρίδια να σχηματίζονται όταν πέρασε ρεύμα από ποτάσα. Τα ασημόχρωμα σφαιρίδια καίγονταν με λιλά φλόγα.',
  }),
  Ca: entry('1808', 'Humphry Davy', {
    en: 'Builders knew lime long before chemists could separate the metal inside it. Davy obtained calcium in an alloy with mercury and then removed the mercury.',
    sv: 'Byggare kände till kalk långt innan kemister kunde skilja ut metallen i den. Davy fick fram kalcium i en legering med kvicksilver som han sedan avlägsnade.',
    el: 'Οι οικοδόμοι γνώριζαν τον ασβέστη πολύ πριν οι χημικοί απομονώσουν το μέταλλό του. Ο Davy πήρε αρχικά ένα κράμα ασβεστίου και υδραργύρου και έπειτα απομάκρυνε τον υδράργυρο.',
  }),
  Sc: entry('1879', 'Lars Fredrik Nilson', {
    en: 'Nilson separated an unfamiliar oxide from Scandinavian minerals. Its properties matched the missing element Mendeleev had predicted below boron.',
    sv: 'Nilson skilde ut en okänd oxid ur skandinaviska mineral. Egenskaperna stämde med det grundämne som Mendelejev hade förutspått under bor.',
    el: 'Ο Nilson διαχώρισε ένα άγνωστο οξείδιο από σκανδιναβικά ορυκτά. Οι ιδιότητές του ταίριαζαν στο στοιχείο που είχε προβλέψει ο Μεντελέγιεφ κάτω από το βόριο.',
  }),
  Ti: entry('1791', 'William Gregor', {
    en: 'A clergyman studying black sand in Cornwall spotted a new metal oxide. Martin Klaproth later found it in rutile and named the element after the Titans.',
    sv: 'En präst som undersökte svart sand i Cornwall fann en ny metalloxid. Martin Klaproth hittade den senare i rutil och döpte grundämnet efter titanerna.',
    el: 'Ένας κληρικός βρήκε ένα νέο οξείδιο μετάλλου στη μαύρη άμμο της Κορνουάλης. Ο Martin Klaproth το εντόπισε αργότερα στο ρουτίλιο και ονόμασε το στοιχείο από τους Τιτάνες.',
  }),
  V: entry('1801', 'Andrés Manuel del Río', {
    en: 'Chemists in Paris mistook his Mexican specimen for a chromium mineral. Nearly 30 years later Nils Gabriel Sefström rediscovered vanadium in Swedish iron.',
    sv: 'Kemister i Paris tog hans mexikanska prov för ett krommineral. Nästan 30 år senare återupptäckte Nils Gabriel Sefström vanadin i svenskt järn.',
    el: 'Χημικοί στο Παρίσι πέρασαν το μεξικανικό δείγμα του για ορυκτό χρωμίου. Σχεδόν 30 χρόνια αργότερα ο Nils Gabriel Sefström ανακάλυψε ξανά το βανάδιο σε σουηδικό σίδηρο.',
  }),
  Cr: entry('1797–1798', 'Nicolas-Louis Vauquelin', {
    en: 'A bright red mineral led Vauquelin to chromium. He found that the same element could give emeralds their green color.',
    sv: 'Ett klarrött mineral ledde Vauquelin till krom. Han fann att samma grundämne kunde ge smaragder deras gröna färg.',
    el: 'Ένα κατακόκκινο ορυκτό οδήγησε τον Vauquelin στο χρώμιο. Διαπίστωσε ότι το ίδιο στοιχείο μπορούσε να δώσει στα σμαράγδια το πράσινο χρώμα τους.',
  }),
  Mn: entry('1774', 'Johan Gottlieb Gahn', {
    en: 'Gahn isolated the metal from pyrolusite, a dark mineral used by prehistoric cave painters. Ignatius Kaim had described an earlier preparation in 1771.',
    sv: 'Gahn isolerade metallen ur pyrolusit, ett mörkt mineral som användes i förhistoriska grottmålningar. Ignatius Kaim hade beskrivit en tidigare framställning 1771.',
    el: 'Ο Gahn απομόνωσε το μέταλλο από πυρολουσίτη, σκούρο ορυκτό που χρησιμοποιούσαν οι προϊστορικοί ζωγράφοι των σπηλαίων. Ο Ignatius Kaim είχε περιγράψει παλαιότερη παρασκευή το 1771.',
  }),
  Fe: entry(null, null, {
    en: 'Egyptian iron objects from around 3500 BCE contain an unusually high proportion of nickel. The likely source was a meteorite.',
    sv: 'Egyptiska järnföremål från omkring 3500 f.Kr. innehåller ovanligt mycket nickel. Järnet kom troligen från en meteorit.',
    el: 'Αιγυπτιακά σιδερένια αντικείμενα γύρω στο 3500 π.Χ. περιέχουν ασυνήθιστα πολύ νικέλιο. Πιθανότατα ο σίδηρός τους προήλθε από μετεωρίτη.',
  }),
  Co: entry('1730–1739', 'Georg Brandt', {
    en: 'Brandt traced a deep blue color to a distinct metal. German miners blamed troublesome ores on a goblin, a Kobold, which gave cobalt its name.',
    sv: 'Brandt spårade en djupblå färg till en egen metall. Tyska gruvarbetare skyllde besvärliga malmer på ett bergtroll, en Kobold, som gav kobolt dess namn.',
    el: 'Ο Brandt συνέδεσε το βαθύ μπλε χρώμα με ένα ξεχωριστό μέταλλο. Οι Γερμανοί μεταλλωρύχοι απέδιδαν τα προβληματικά μεταλλεύματα σε ένα ξωτικό, το Kobold, που έδωσε το όνομά του στο κοβάλτιο.',
  }),
  Ni: entry('1751', 'Axel Fredrik Cronstedt', {
    en: 'Cronstedt expected copper in a Swedish ore. The metal he found instead took its name from Kupfernickel, the miners’ nickname for the deceptive ore.',
    sv: 'Cronstedt väntade sig koppar i en svensk malm. Metallen han fann fick i stället namn efter Kupfernickel, gruvarbetarnas öknamn på den förrädiska malmen.',
    el: 'Ο Cronstedt περίμενε να βρει χαλκό σε ένα σουηδικό μετάλλευμα. Το νέο μέταλλο πήρε το όνομά του από το Kupfernickel, το παρατσούκλι που έδιναν οι μεταλλωρύχοι στο παραπλανητικό μετάλλευμα.',
  }),
  Cu: entry(null, null, {
    en: 'Copper beads found in northern Iraq are over 10,000 years old. Early craftspeople could shape pieces of naturally occurring metal without smelting ore.',
    sv: 'Kopparpärlor från norra Irak är över 10 000 år gamla. Tidiga hantverkare kunde forma bitar av gedigen koppar utan att smälta malm.',
    el: 'Χάλκινες χάντρες από το βόρειο Ιράκ έχουν ηλικία πάνω από 10.000 χρόνια. Οι τεχνίτες μπορούσαν να δουλεύουν τον αυτοφυή χαλκό χωρίς να λιώνουν μετάλλευμα.',
  }),
  Zn: entry('1100–1500', 'Zawar, Rajasthan', {
    en: 'Metallurgists in India produced zinc on a large scale centuries before Andreas Marggraf described its isolation in Berlin in 1746. The earliest makers’ names are lost.',
    sv: 'Indiska metallurger framställde zink i stor skala flera sekler innan Andreas Marggraf beskrev isoleringen i Berlin 1746. De första tillverkarnas namn är okända.',
    el: 'Ινδοί μεταλλουργοί παρήγαγαν ψευδάργυρο σε μεγάλη κλίμακα αιώνες πριν ο Andreas Marggraf περιγράψει την απομόνωσή του στο Βερολίνο το 1746. Τα ονόματα των πρώτων τεχνιτών χάθηκαν.',
  }),
  Ga: entry('1875', 'Paul-Émile Lecoq de Boisbaudran', {
    en: 'A violet spectral line revealed gallium in zinc ore. Its density proved remarkably close to Mendeleev’s prediction for the gap below aluminium.',
    sv: 'En violett spektrallinje avslöjade gallium i zinkmalm. Densiteten låg förbluffande nära Mendelejevs förutsägelse för luckan under aluminium.',
    el: 'Μια ιώδης φασματική γραμμή αποκάλυψε γάλλιο σε μετάλλευμα ψευδαργύρου. Η πυκνότητά του ήταν πολύ κοντά στην πρόβλεψη του Μεντελέγιεφ για το κενό κάτω από το αργίλιο.',
  }),
  Ge: entry('1886', 'Clemens Winkler', {
    en: 'Winkler could account for only 93% of a silver mineral from Freiberg. The missing 7% led him to the element predicted just below silicon.',
    sv: 'Winkler kunde bara förklara 93 % av ett silvermineral från Freiberg. De återstående 7 % ledde honom till grundämnet som förutspåtts under kisel.',
    el: 'Ο Winkler μπορούσε να εξηγήσει μόνο το 93% ενός ορυκτού αργύρου από το Φράιμπεργκ. Το υπόλοιπο 7% τον οδήγησε στο στοιχείο που είχε προβλεφθεί κάτω από το πυρίτιο.',
  }),
  As: entry('≈1250', 'Albertus Magnus', {
    en: 'The medieval scholar is traditionally credited with isolating arsenic. Its colorful compounds had already been used as pigments in antiquity.',
    sv: 'Den medeltida lärde brukar tillskrivas isoleringen av arsenik. Färgstarka arsenikföreningar användes som pigment redan under antiken.',
    el: 'Η απομόνωση του αρσενικού αποδίδεται παραδοσιακά στον μεσαιωνικό λόγιο. Οι πολύχρωμες ενώσεις του χρησιμοποιούνταν ως χρωστικές ήδη στην αρχαιότητα.',
  }),
  Se: entry('1817', 'Jöns Jacob Berzelius', {
    en: 'A reddish deposit at a sulfuric acid works looked like tellurium. Berzelius named the new element after the Moon, a companion to tellurium’s Earth.',
    sv: 'En rödaktig avlagring i en svavelsyrafabrik liknade tellur. Berzelius döpte det nya grundämnet efter månen, en följeslagare till tellur som fått namn efter jorden.',
    el: 'Ένα κοκκινωπό ίζημα σε εργοστάσιο θειικού οξέος θύμιζε τελλούριο. Ο Berzelius έδωσε στο νέο στοιχείο το όνομα της Σελήνης, συντρόφου της Γης από την οποία πήρε το όνομά του το τελλούριο.',
  }),
  Br: entry('1825–1826', 'Carl Löwig · Antoine-Jérôme Balard', {
    en: 'Löwig had a sample from spring water in 1825. While he prepared more for his professor, Balard published his independent discovery in France.',
    sv: 'Löwig hade ett prov ur källvatten 1825. Medan han tog fram mer åt sin professor publicerade Balard sin oberoende upptäckt i Frankrike.',
    el: 'Ο Löwig είχε ήδη δείγμα από νερό πηγής το 1825. Όσο ετοίμαζε περισσότερο για τον καθηγητή του, ο Balard δημοσίευσε την ανεξάρτητη ανακάλυψή του στη Γαλλία.',
  }),
  Kr: entry('1898', 'William Ramsay · Morris Travers', {
    en: 'Krypton turned up in the tiny residue left as liquid air evaporated. Its name comes from the Greek for “hidden”.',
    sv: 'Krypton dök upp i den lilla rest som blev kvar när flytande luft avdunstade. Namnet kommer från grekiskans ord för ”dold”.',
    el: 'Το κρυπτό βρέθηκε στο ελάχιστο υπόλειμμα που απέμεινε καθώς εξατμιζόταν υγρός αέρας. Το όνομά του σημαίνει «κρυμμένο».',
  }),
  Rb: entry('1861', 'Robert Bunsen · Gustav Kirchhoff', {
    en: 'Two striking red lines in the spectrum of a mineral sample gave away the element and inspired its name.',
    sv: 'Två tydliga röda linjer i ett mineralprovs spektrum avslöjade grundämnet och gav det dess namn.',
    el: 'Δύο έντονες κόκκινες γραμμές στο φάσμα ενός ορυκτού αποκάλυψαν το στοιχείο και έδωσαν την έμπνευση για το όνομά του.',
  }),
  Sr: entry('1790', 'Adair Crawford', {
    en: 'An odd mineral from a Scottish lead mine led Crawford to a new kind of earth. The village of Strontian gave the element its name. Davy isolated the metal in 1808.',
    sv: 'Ett ovanligt mineral från en skotsk blygruva ledde Crawford till en ny jordart. Byn Strontian gav grundämnet dess namn. Davy isolerade metallen 1808.',
    el: 'Ένα παράξενο ορυκτό από σκωτσέζικο ορυχείο μολύβδου οδήγησε τον Crawford σε μια νέα γαία. Το χωριό Strontian έδωσε το όνομα στο στοιχείο. Ο Davy απομόνωσε το μέταλλο το 1808.',
  }),
  Y: entry('1794', 'Johan Gadolin', {
    en: 'Gadolin analyzed a black rock from Ytterby in Sweden. Four elements now bear versions of the village’s name—yttrium, terbium, erbium and ytterbium.',
    sv: 'Gadolin undersökte en svart sten från Ytterby. Fyra grundämnen har fått namn efter den svenska orten, nämligen yttrium, terbium, erbium och ytterbium.',
    el: 'Ο Gadolin ανέλυσε ένα μαύρο πέτρωμα από το σουηδικό χωριό Ytterby. Από το χωριό πήραν το όνομά τους τέσσερα στοιχεία, το ύττριο, το τέρβιο, το έρβιο και το υττέρβιο.',
  }),
  Zr: entry('1789', 'Martin Heinrich Klaproth', {
    en: 'Klaproth separated a new oxide from the gemstone zircon. In 1824 Berzelius obtained the metal itself as a black powder.',
    sv: 'Klaproth skilde ut en ny oxid ur ädelstenen zirkon. År 1824 fick Berzelius fram själva metallen som ett svart pulver.',
    el: 'Ο Klaproth διαχώρισε ένα νέο οξείδιο από τον ορυκτό ζιρκόν. Το 1824 ο Berzelius πήρε το ίδιο το μέταλλο ως μαύρη σκόνη.',
  }),
  Nb: entry('1801', 'Charles Hatchett', {
    en: 'A specimen in the British Museum led Hatchett to “columbium”. The later name niobium honors Niobe, daughter of Tantalus, a nod to the metal’s close resemblance to tantalum.',
    sv: 'Ett prov på British Museum ledde Hatchett till ”columbium”. Namnet niob kommer från Niobe, Tantalos dotter, och anspelar på likheten med tantal.',
    el: 'Ένα δείγμα στο Βρετανικό Μουσείο οδήγησε τον Hatchett στο «κολούμβιο». Το μεταγενέστερο όνομα νιόβιο τιμά τη Νιόβη, κόρη του Ταντάλου, λόγω της ομοιότητας με το ταντάλιο.',
  }),
  Mo: entry('1778–1781', 'Carl Wilhelm Scheele · Peter Jacob Hjelm', {
    en: 'A black mineral had been mistaken for both lead ore and graphite. Scheele ruled out both in 1778 and passed the puzzle to Hjelm, who isolated the metal in 1781.',
    sv: 'Ett svart mineral hade förväxlats med både blymalm och grafit. Scheele uteslöt båda 1778 och lämnade gåtan till Hjelm, som isolerade metallen 1781.',
    el: 'Ένα μαύρο ορυκτό είχε θεωρηθεί πότε μετάλλευμα μολύβδου και πότε γραφίτης. Ο Scheele απέκλεισε και τα δύο το 1778. Ο Hjelm απομόνωσε το μέταλλο το 1781.',
  }),
  Tc: entry('1937', 'Carlo Perrier · Emilio Segrè', {
    en: 'The clue traveled from California to Italy in a piece of irradiated molybdenum. Technetium became the first element discovered through artificial production.',
    sv: 'Ledtråden reste från Kalifornien till Italien i en bit bestrålat molybden. Teknetium blev det första grundämnet som upptäcktes genom konstgjord framställning.',
    el: 'Το στοιχείο ταξίδεψε από την Καλιφόρνια στην Ιταλία μέσα σε ένα κομμάτι ακτινοβολημένου μολυβδαινίου. Το τεχνήτιο ήταν το πρώτο στοιχείο που ανακαλύφθηκε με τεχνητή παραγωγή.',
  }),
  Ru: entry('1844', 'Karl Ernst Claus', {
    en: 'Claus confirmed the new metal in platinum residues at Kazan. He kept a name proposed earlier by Gottfried Osann, from Ruthenia, a Latin name for Russia.',
    sv: 'I Kazan bekräftade Claus den nya metallen i platinarester. Han behöll Gottfried Osanns namnförslag efter Ruthenia, ett latinskt namn på Ryssland.',
    el: 'Στο Καζάν ο Claus επιβεβαίωσε την ύπαρξη του μετάλλου σε υπολείμματα λευκοχρύσου. Κράτησε το όνομα που πρότεινε ο Gottfried Osann από το Ruthenia, λατινική ονομασία της Ρωσίας.',
  }),
  Rh: entry('1803', 'William Hyde Wollaston', {
    en: 'After removing platinum and palladium from a solution, Wollaston found rose-red crystals. The Greek word for rose gave rhodium its name.',
    sv: 'När Wollaston tagit bort platina och palladium ur en lösning fick han rosenröda kristaller. Grekiskans ord för ros gav rodium dess namn.',
    el: 'Αφού αφαίρεσε λευκόχρυσο και παλλάδιο από ένα διάλυμα, ο Wollaston βρήκε ρόδινους κρυστάλλους. Από το «ρόδον» προήλθε το όνομα ρόδιο.',
  }),
  Pd: entry('1803', 'William Hyde Wollaston', {
    en: 'Wollaston put the metal on sale anonymously as a new kind of silver. He revealed himself as its discoverer in 1805 after a chemist declared it an alloy.',
    sv: 'Wollaston sålde metallen anonymt som en ny sorts silver. När en kemist påstod att det var en legering trädde Wollaston fram som upptäckare 1805.',
    el: 'Ο Wollaston πούλησε ανώνυμα το μέταλλο ως νέο είδος αργύρου. Όταν ένας χημικός το χαρακτήρισε κράμα, αποκάλυψε το 1805 ότι το είχε ανακαλύψει ο ίδιος.',
  }),
  Ag: entry(null, null, {
    en: 'Mining debris in present-day Greece and Turkey dates silver extraction to around 3000 BCE. The mines of Laurion later helped finance ancient Athens.',
    sv: 'Slagg i dagens Grekland och Turkiet visar att silver utvanns omkring 3000 f.Kr. Senare bidrog gruvorna i Laurion till Atens rikedom.',
    el: 'Σκωρίες στη σημερινή Ελλάδα και Τουρκία μαρτυρούν εξόρυξη αργύρου γύρω στο 3000 π.Χ. Αργότερα τα μεταλλεία του Λαυρίου χρηματοδότησαν την αρχαία Αθήνα.',
  }),
  Cd: entry('1817', 'Friedrich Stromeyer', {
    en: 'An apothecary’s zinc oxide should have been white. Stromeyer followed the unexpected discoloration to traces of a new metal.',
    sv: 'Apotekarnas zinkoxid skulle vara vit. Stromeyer spårade den oväntade missfärgningen till små mängder av en ny metall.',
    el: 'Το οξείδιο του ψευδαργύρου των φαρμακείων έπρεπε να είναι λευκό. Ο Stromeyer εντόπισε την αιτία του ασυνήθιστου χρώματος σε ίχνη ενός νέου μετάλλου.',
  }),
  In: entry('1863', 'Ferdinand Reich · Hieronymus Theodor Richter', {
    en: 'Reich was color-blind and asked Richter to inspect the spectrum. Richter spotted the brilliant indigo line that gave the element its name.',
    sv: 'Reich var färgblind och bad Richter granska spektrumet. Richter såg den lysande indigoblå linje som gav grundämnet dess namn.',
    el: 'Ο Reich είχε αχρωματοψία και ζήτησε από τον Richter να εξετάσει το φάσμα. Εκείνος διέκρινε τη λαμπρή γραμμή στο χρώμα του λουλακιού που έδωσε το όνομα στο ίνδιο.',
  }),
  Sn: entry(null, null, {
    en: 'Around 3000 BCE, craftspeople in Egypt, Mesopotamia and the Indus Valley used tin with copper to make bronze. Their alloy gave an age its name.',
    sv: 'Omkring 3000 f.Kr. använde hantverkare i Egypten, Mesopotamien och Indusdalen tenn och koppar för att göra brons. Legeringen gav en hel tidsålder dess namn.',
    el: 'Γύρω στο 3000 π.Χ. τεχνίτες στην Αίγυπτο, τη Μεσοποταμία και την κοιλάδα του Ινδού έφτιαχναν μπρούντζο από κασσίτερο και χαλκό. Το κράμα έδωσε το όνομά του σε μια εποχή.',
  }),
  Sb: entry(null, null, {
    en: 'Ancient Egyptians used dark antimony sulfide as eye makeup. A papyrus from the 16th century BCE mentions the mineral.',
    sv: 'Forntidens egyptier använde mörk antimonsulfid som ögonsmink. Mineralet nämns i en papyrusrulle från 1500-talet f.Kr.',
    el: 'Οι αρχαίοι Αιγύπτιοι χρησιμοποιούσαν σκούρο θειούχο αντιμόνιο για να βάφουν τα μάτια τους. Το ορυκτό αναφέρεται σε πάπυρο του 16ου αιώνα π.Χ.',
  }),
  Te: entry('1782–1783', 'Franz Joseph Müller von Reichenstein', {
    en: 'A puzzling gold ore in Transylvania led Müller to a new element. Klaproth later confirmed it and named it after Tellus, the Earth.',
    sv: 'En gåtfull guldmalm i Transsylvanien ledde Müller till ett nytt grundämne. Klaproth bekräftade senare fyndet och döpte det efter Tellus, jorden.',
    el: 'Ένα παράξενο μετάλλευμα χρυσού στην Τρανσυλβανία οδήγησε τον Müller σε νέο στοιχείο. Ο Klaproth επιβεβαίωσε την ανακάλυψη και το ονόμασε από τη λατινική λέξη Tellus, Γη.',
  }),
  I: entry('1811', 'Bernard Courtois', {
    en: 'Courtois was making saltpeter in Paris when violet fumes rose from seaweed ash. They condensed into shiny crystals.',
    sv: 'Courtois tillverkade salpeter i Paris när violetta ångor steg ur tångaska. Ångorna bildade glänsande kristaller.',
    el: 'Ο Courtois παρασκεύαζε νίτρο στο Παρίσι όταν είδε ιώδεις ατμούς να αναδύονται από στάχτη φυκιών. Οι ατμοί σχημάτισαν λαμπερούς κρυστάλλους.',
  }),
  Xe: entry('1898', 'William Ramsay · Morris Travers', {
    en: 'The pair found xenon while separating gases from liquid air. It took until 1962 for Neil Bartlett to show that this supposedly inert gas could form a compound.',
    sv: 'De fann xenon när de separerade gaser ur flytande luft. Först 1962 visade Neil Bartlett att den förmodat inerta gasen kunde bilda en förening.',
    el: 'Οι δύο ερευνητές βρήκαν το ξένο διαχωρίζοντας αέρια από υγρό αέρα. Μόλις το 1962 ο Neil Bartlett έδειξε ότι το θεωρούμενο αδρανές αέριο μπορούσε να σχηματίσει ένωση.',
  }),
  Cs: entry('1860', 'Robert Bunsen · Gustav Kirchhoff', {
    en: 'Two sky-blue lines appeared in the spectrum of German mineral water. They inspired the name caesium, from the Latin caesius.',
    sv: 'Två himmelsblå linjer syntes i spektrumet från tyskt mineralvatten. De gav upphov till namnet cesium, efter latinets caesius.',
    el: 'Δύο γαλάζιες γραμμές εμφανίστηκαν στο φάσμα γερμανικού μεταλλικού νερού. Έδωσαν στο καίσιο το όνομά του από το λατινικό caesius.',
  }),
  Ba: entry('1808', 'Humphry Davy', {
    en: 'Two centuries before Davy isolated barium, an unusual stone from Bologna fascinated observers. A preparation made from this barium mineral glowed in the dark.',
    sv: 'Två sekler innan Davy isolerade barium väckte en märklig sten från Bologna uppmärksamhet. Ett ämne framställt ur bariummineralet lyste i mörkret.',
    el: 'Δύο αιώνες πριν ο Davy απομονώσει το βάριο, μια παράξενη πέτρα από την Μπολόνια προκαλούσε θαυμασμό. Ένα παρασκεύασμα από αυτό το ορυκτό βαρίου έλαμπε στο σκοτάδι.',
  }),
  La: entry('1839', 'Carl Gustaf Mosander', {
    en: 'Mosander found lanthanum concealed in material thought to be pure cerium oxide. Its name comes from a Greek verb meaning “to escape notice”.',
    sv: 'Mosander fann lantan gömt i vad man trodde var ren ceriumoxid. Namnet kommer från ett grekiskt verb som betyder ”undgå upptäckt”.',
    el: 'Ο Mosander βρήκε το λανθάνιο κρυμμένο σε υλικό που θεωρούνταν καθαρό οξείδιο του δημητρίου. Το όνομα προέρχεται από το ρήμα «λανθάνω».',
  }),
  Ce: entry('1803', 'Jöns Jacob Berzelius · Wilhelm Hisinger · Martin Heinrich Klaproth', {
    en: 'The Swedish pair and Klaproth in Germany identified cerium independently. Its name celebrates Ceres, a small world discovered just two years earlier.',
    sv: 'Den svenska duon och Klaproth i Tyskland identifierade cerium oberoende av varandra. Namnet hedrar himlakroppen Ceres som upptäckts bara två år tidigare.',
    el: 'Οι δύο Σουηδοί και ο Klaproth στη Γερμανία αναγνώρισαν ανεξάρτητα το δημήτριο. Το όνομα τιμά τη Δήμητρα, το ουράνιο σώμα που είχε ανακαλυφθεί μόλις δύο χρόνια νωρίτερα.',
  }),
  Pr: entry('1885', 'Carl Auer von Welsbach', {
    en: 'For decades chemists thought didymium was one element. When Auer separated it into two, he named this one the “green twin”.',
    sv: 'I årtionden trodde kemister att didym var ett grundämne. När Auer skilde det i två gav han det ena namnet ”den gröna tvillingen”.',
    el: 'Επί δεκαετίες οι χημικοί θεωρούσαν το διδύμιο ένα στοιχείο. Όταν ο Auer το διαχώρισε στα δύο, ονόμασε το ένα «πράσινο δίδυμο».',
  }),
  Nd: entry('1885', 'Carl Auer von Welsbach', {
    en: 'Neodymium was the “new twin” separated from didymium in Vienna. Auer’s teacher Robert Bunsen accepted the discovery years before some of his peers.',
    sv: 'Neodym var den ”nya tvillingen” som skildes ut ur didym i Wien. Auers lärare Robert Bunsen godtog upptäckten flera år före en del kollegor.',
    el: 'Το νεοδύμιο ήταν το «νέο δίδυμο» που διαχωρίστηκε από το διδύμιο στη Βιέννη. Ο δάσκαλος του Auer, Robert Bunsen, αποδέχτηκε την ανακάλυψη χρόνια πριν από ορισμένους συναδέλφους του.',
  }),
  Pm: entry('1945', 'Jacob Marinsky · Lawrence Glendenin · Charles Coryell', {
    en: 'At Oak Ridge the team separated element 61 from uranium fission products. Its name honors Prometheus, who stole fire from the gods.',
    sv: 'I Oak Ridge skilde gruppen ut grundämne 61 ur uranets klyvningsprodukter. Namnet hedrar Prometheus som stal elden från gudarna.',
    el: 'Στο Όουκ Ριτζ η ομάδα απομόνωσε το στοιχείο 61 από προϊόντα σχάσης του ουρανίου. Το όνομα τιμά τον Προμηθέα που έκλεψε τη φωτιά από τους θεούς.',
  }),
  Sm: entry('1879', 'Paul-Émile Lecoq de Boisbaudran', {
    en: 'The solid in his experiment settled out in two stages. The first fraction had a spectrum that revealed a new element, named for the mineral samarskite.',
    sv: 'I hans försök bildades en fällning i två steg. Den första delens spektrum avslöjade ett nytt grundämne som fick namn efter mineralet samarskit.',
    el: 'Στο πείραμά του το ίζημα σχηματίστηκε σε δύο στάδια. Το φάσμα του πρώτου τμήματος αποκάλυψε νέο στοιχείο, που πήρε το όνομα του ορυκτού σαμαρσκίτη.',
  }),
  Eu: entry('1901', 'Eugène-Anatole Demarçay', {
    en: 'Repeated crystallization revealed a second element hiding in samarium salts. Demarçay named his find after Europe.',
    sv: 'Upprepad kristallisation avslöjade ett annat grundämne i samariumsalter. Demarçay döpte sitt fynd efter Europa.',
    el: 'Με διαδοχικές κρυσταλλώσεις αποκαλύφθηκε ένα δεύτερο στοιχείο κρυμμένο σε άλατα σαμαρίου. Ο Demarçay το ονόμασε προς τιμήν της Ευρώπης.',
  }),
  Gd: entry('1880', 'Jean Charles Galissard de Marignac', {
    en: 'Marignac found the element in Geneva. Six years later Lecoq de Boisbaudran gave it a name honoring Johan Gadolin, the chemist who had identified yttrium.',
    sv: 'Marignac upptäckte grundämnet i Genève. Sex år senare gav Lecoq de Boisbaudran det namn efter Johan Gadolin, kemisten som hade identifierat yttrium.',
    el: 'Ο Marignac το ανακάλυψε στη Γενεύη. Έξι χρόνια αργότερα ο Lecoq de Boisbaudran του έδωσε το όνομα του Johan Gadolin, του χημικού που είχε αναγνωρίσει το ύττριο.',
  }),
  Tb: entry('1843', 'Carl Gustaf Mosander', {
    en: 'In Stockholm, Mosander suspected that yttrium oxide concealed another element. It turned out to conceal two, terbium and erbium.',
    sv: 'I Stockholm misstänkte Mosander att yttriumoxid dolde ännu ett grundämne. Det visade sig finnas två, terbium och erbium.',
    el: 'Στη Στοκχόλμη ο Mosander υποψιάστηκε ότι το οξείδιο του υττρίου έκρυβε ακόμη ένα στοιχείο. Τελικά έκρυβε δύο, το τέρβιο και το έρβιο.',
  }),
  Dy: entry('1886', 'Paul-Émile Lecoq de Boisbaudran', {
    en: 'Separating dysprosium from holmium was so laborious that its discoverer chose a Greek name meaning “hard to get”. He did some of the work on his marble mantelpiece.',
    sv: 'Det var så mödosamt att skilja dysprosium från holmium att upptäckaren valde ett grekiskt namn som betyder ”svåråtkomlig”. En del av arbetet gjorde han på spiselkransen av marmor.',
    el: 'Ο διαχωρισμός από το όλμιο ήταν τόσο επίπονος που ο ερευνητής διάλεξε τη λέξη «δυσπρόσιτος» για το όνομα του στοιχείου. Έκανε μέρος της δουλειάς πάνω στο μάρμαρο του τζακιού του.',
  }),
  Ho: entry('1878–1879', 'Marc Delafontaine · Jacques-Louis Soret · Per Teodor Cleve', {
    en: 'Unexplained spectral lines drew attention in Geneva. Cleve independently separated the oxide in Uppsala and chose a name from Holmia, Latin for Stockholm.',
    sv: 'Oförklarade spektrallinjer väckte intresse i Genève. Oberoende av forskarna där skilde Cleve ut oxiden i Uppsala och gav den namn efter Holmia, latin för Stockholm.',
    el: 'Ανεξήγητες φασματικές γραμμές κίνησαν το ενδιαφέρον στη Γενεύη. Ανεξάρτητα, ο Cleve διαχώρισε το οξείδιο στην Ουψάλα και διάλεξε το όνομα από το Holmia, τη λατινική ονομασία της Στοκχόλμης.',
  }),
  Er: entry('1843', 'Carl Gustaf Mosander', {
    en: 'Mosander’s work on yttrium oxide revealed erbium. Nearly a century passed before Wilhelm Klemm and Heinrich Bommer obtained pure metal in 1934.',
    sv: 'Mosanders arbete med yttriumoxid avslöjade erbium. Nästan ett sekel gick innan Wilhelm Klemm och Heinrich Bommer fick fram ren metall 1934.',
    el: 'Ο Mosander εντόπισε το έρβιο μελετώντας οξείδιο του υττρίου. Πέρασε σχεδόν ένας αιώνας μέχρι να πάρουν καθαρό μέταλλο οι Wilhelm Klemm και Heinrich Bommer το 1934.',
  }),
  Tm: entry('1879', 'Per Teodor Cleve', {
    en: 'Cleve separated thulium oxide in Uppsala. Its name recalls Thule, a distant northern land on ancient maps.',
    sv: 'Cleve skilde ut tuliumoxid i Uppsala. Namnet syftar på Thule, ett avlägset land i norr på antikens kartor.',
    el: 'Ο Cleve διαχώρισε το οξείδιο του θουλίου στην Ουψάλα. Το όνομα θυμίζει τη Θούλη, μια μακρινή βόρεια χώρα των αρχαίων χαρτών.',
  }),
  Yb: entry('1878', 'Jean Charles Galissard de Marignac', {
    en: 'Marignac separated a new oxide from material labeled erbium oxide. In 1907 even his new oxide turned out to hide another element, lutetium.',
    sv: 'Marignac skilde ut en ny oxid ur vad som kallades erbiumoxid. År 1907 visade sig även den nya oxiden dölja ett annat grundämne, lutetium.',
    el: 'Ο Marignac διαχώρισε ένα νέο οξείδιο από υλικό που θεωρούνταν οξείδιο του ερβίου. Το 1907 αποδείχθηκε ότι και το νέο οξείδιο έκρυβε άλλο στοιχείο, το λουτήτιο.',
  }),
  Lu: entry('1907', 'Georges Urbain · Carl Auer von Welsbach · Charles James', {
    en: 'Three researchers independently separated lutetium from ytterbium. Urbain published first and proposed a name derived from Lutetia, the Roman name for Paris.',
    sv: 'Tre forskare skilde oberoende av varandra lutetium från ytterbium. Urbain publicerade först och föreslog ett namn efter Lutetia, romarnas namn på Paris.',
    el: 'Τρεις ερευνητές διαχώρισαν ανεξάρτητα το λουτήτιο από το υττέρβιο. Ο Urbain δημοσίευσε πρώτος και πρότεινε όνομα από το Lutetia, τη ρωμαϊκή ονομασία του Παρισιού.',
  }),
  Hf: entry('1923', 'Dirk Coster · George de Hevesy', {
    en: 'The pair announced element 72 after examining Norwegian zircon in Copenhagen. Some commercial zirconium oxide already contained as much as 5% hafnium.',
    sv: 'Forskarna presenterade grundämne 72 efter att ha undersökt norsk zirkon i Köpenhamn. Viss zirkoniumoxid på marknaden innehöll redan upp till 5 % hafnium.',
    el: 'Οι ερευνητές ανακοίνωσαν το στοιχείο 72 αφού μελέτησαν νορβηγικό ζιρκόν στην Κοπεγχάγη. Ορισμένα εμπορικά δείγματα οξειδίου του ζιρκονίου περιείχαν ήδη έως και 5% άφνιο.',
  }, 'hafnium-1923'),
  Ta: entry('1802', 'Anders Gustaf Ekeberg', {
    en: 'Ekeberg reported tantalum in Uppsala. Its chemistry was so close to niobium’s that the debate over whether they were the same metal lasted for decades.',
    sv: 'Ekeberg presenterade tantal i Uppsala. Tantal och niob var så lika kemiskt att frågan om de var samma metall debatterades i årtionden.',
    el: 'Ο Ekeberg ανακοίνωσε το ταντάλιο στην Ουψάλα. Η χημική του ομοιότητα με το νιόβιο ήταν τέτοια που η συζήτηση για το αν ήταν το ίδιο μέταλλο κράτησε δεκαετίες.',
  }),
  W: entry('1783', 'Juan José de Elhuyar · Fausto de Elhuyar', {
    en: 'Two years after Scheele studied a new oxide, the brothers isolated the metal in Spain. Its English name tungsten comes from the Swedish words for “heavy stone”.',
    sv: 'Två år efter att Scheele undersökt en ny oxid isolerade bröderna metallen i Spanien. Det engelska namnet tungsten kommer från svenskans ”tung sten”.',
    el: 'Δύο χρόνια μετά τη μελέτη ενός νέου οξειδίου από τον Scheele, τα αδέλφια απομόνωσαν το μέταλλο στην Ισπανία. Η αγγλική ονομασία tungsten σημαίνει «βαριά πέτρα» στα σουηδικά.',
  }),
  Re: entry('1925', 'Ida Tacke · Walter Noddack · Otto Berg', {
    en: 'The team identified the missing element below technetium. Its name comes from Rhenus, the Latin name for the Rhine.',
    sv: 'Gruppen identifierade grundämnet som saknades under teknetium. Namnet kommer från Rhenus, det latinska namnet på Rhen.',
    el: 'Η ομάδα αναγνώρισε το στοιχείο που έλειπε κάτω από το τεχνήτιο. Το όνομα προέρχεται από το Rhenus, τη λατινική ονομασία του Ρήνου.',
  }),
  Os: entry('1803', 'Smithson Tennant', {
    en: 'A black residue from platinum refining was assumed to be graphite. Tennant found two metals in it. The powerful smell of an oxide gave osmium its name.',
    sv: 'En svart rest från platinaframställning antogs vara grafit. Tennant fann två metaller i den. Den starka lukten från en oxid gav osmium dess namn.',
    el: 'Ένα μαύρο υπόλειμμα από τον καθαρισμό λευκοχρύσου θεωρούνταν γραφίτης. Ο Tennant βρήκε δύο μέταλλα σε αυτό. Η έντονη οσμή ενός οξειδίου έδωσε το όνομα στο όσμιο.',
  }),
  Ir: entry('1803', 'Smithson Tennant', {
    en: 'Tennant found iridium alongside osmium in London. Its salts displayed so many colors that he named the metal after Iris, the Greek goddess of the rainbow.',
    sv: 'Tennant fann iridium tillsammans med osmium i London. Salterna hade så många färger att han döpte metallen efter Iris, regnbågens grekiska gudinna.',
    el: 'Ο Tennant βρήκε το ιρίδιο μαζί με το όσμιο στο Λονδίνο. Τα άλατά του είχαν τόσα χρώματα που ονόμασε το μέταλλο προς τιμήν της Ίριδας, θεάς του ουράνιου τόξου.',
  }),
  Pt: entry(null, null, {
    en: 'Indigenous metalworkers on the Pacific coast of South America worked platinum long before Antonio de Ulloa encountered it in 1735. The Spanish word platina means “little silver”.',
    sv: 'Hantverkare bland Sydamerikas urfolk bearbetade platina vid Stillahavskusten långt innan Antonio de Ulloa stötte på metallen 1735. Spanskans platina betyder ”litet silver”.',
    el: 'Αυτόχθονες μεταλλουργοί στις ακτές του Ειρηνικού στη Νότια Αμερική κατεργάζονταν λευκόχρυσο πολύ πριν τον συναντήσει ο Antonio de Ulloa το 1735. Το ισπανικό platina σημαίνει «μικρό ασήμι».',
  }),
  Au: entry(null, null, {
    en: 'People could collect gold straight from streambeds. Around 640 BCE, the kingdom of Lydia minted coins from electrum, a natural mixture of gold and silver.',
    sv: 'Människor kunde plocka guld direkt ur bäckar. Omkring 640 f.Kr. präglade kungariket Lydien mynt av elektrum, en naturlig blandning av guld och silver.',
    el: 'Οι άνθρωποι μάζευαν χρυσό απευθείας από τις κοίτες των ποταμών. Γύρω στο 640 π.Χ. το βασίλειο της Λυδίας έκοβε νομίσματα από ήλεκτρο, φυσικό μείγμα χρυσού και αργύρου.',
  }),
  Hg: entry(null, null, {
    en: 'Long before the liquid metal had a chemical symbol, artists used its bright red ore, cinnabar, as a pigment. Ancient metalworkers prized mercury’s ability to dissolve gold.',
    sv: 'Långt innan den flytande metallen fick en kemisk beteckning använde konstnärer dess klarröda malm cinnober som pigment. Forntidens hantverkare utnyttjade kvicksilvrets förmåga att lösa guld.',
    el: 'Πολύ πριν το υγρό μέταλλο αποκτήσει χημικό σύμβολο, οι ζωγράφοι χρησιμοποιούσαν το κατακόκκινο μετάλλευμά του, την κιννάβαρη, ως χρωστική. Οι αρχαίοι τεχνίτες γνώριζαν ότι ο υδράργυρος διαλύει τον χρυσό.',
  }),
  Tl: entry('1861–1862', 'William Crookes · Claude-Auguste Lamy', {
    en: 'Crookes spotted a green spectral line. Lamy exhibited a small bar of the metal in London the next year. After a dispute both received medals.',
    sv: 'Crookes såg en grön spektrallinje. Året därpå ställde Lamy ut en liten tacka av metallen i London. Efter en tvist fick båda medalj.',
    el: 'Ο Crookes παρατήρησε μια πράσινη φασματική γραμμή. Τον επόμενο χρόνο ο Lamy εξέθεσε μια μικρή ράβδο μετάλλου στο Λονδίνο. Μετά από διαμάχη πήραν και οι δύο μετάλλιο.',
  }),
  Pb: entry(null, null, {
    en: 'People have mined lead for over 6,000 years. Ancient Greek craftspeople also turned the gray metal into a white pigment.',
    sv: 'Människor har brutit bly i över 6 000 år. Hantverkare i antikens Grekland framställde även ett vitt pigment av den grå metallen.',
    el: 'Οι άνθρωποι εξορύσσουν μόλυβδο εδώ και πάνω από 6.000 χρόνια. Οι τεχνίτες στην αρχαία Ελλάδα μετέτρεπαν επίσης το γκρίζο μέταλλο σε λευκή χρωστική.',
  }),
  Bi: entry('1753', 'Claude François Geoffroy', {
    en: 'Printers had already used bismuth in type metal for centuries when Geoffroy showed that it was distinct from lead.',
    sv: 'Boktryckare hade använt vismut i typmetall i århundraden när Geoffroy visade att vismut och bly var olika metaller.',
    el: 'Οι τυπογράφοι χρησιμοποιούσαν ήδη βισμούθιο στα μεταλλικά τους στοιχεία επί αιώνες όταν ο Geoffroy απέδειξε ότι διέφερε από τον μόλυβδο.',
  }),
  Po: entry('1898', 'Marie Curie · Pierre Curie', {
    en: 'The Curies traced unexpected radioactivity in pitchblende to a new element. They chose the name to draw attention to Marie’s homeland, Poland.',
    sv: 'Paret Curie spårade oväntad radioaktivitet i pechblände till ett nytt grundämne. Med namnet ville de uppmärksamma Maries hemland Polen.',
    el: 'Οι Κιουρί απέδωσαν την απρόσμενη ραδιενέργεια του πισσουρανίτη σε νέο στοιχείο. Με το όνομα θέλησαν να στρέψουν την προσοχή στην πατρίδα της Μαρί, την Πολωνία.',
  }),
  At: entry('1940', 'Dale Corson · Kenneth MacKenzie · Emilio Segrè', {
    en: 'The Berkeley team produced element 85 from bismuth. Its name comes from the Greek for “unstable”, a fitting choice for an element with no stable isotopes.',
    sv: 'Gruppen i Berkeley framställde grundämne 85 ur vismut. Namnet kommer från grekiskans ord för ”instabil”, passande för ett ämne utan stabila isotoper.',
    el: 'Η ομάδα του Μπέρκλεϊ παρήγαγε το στοιχείο 85 από βισμούθιο. Το όνομα προέρχεται από τη λέξη «άστατος», ταιριαστή για ένα στοιχείο χωρίς σταθερά ισότοπα.',
  }),
  Rn: entry('1899–1900', 'Ernest Rutherford · Robert Owens · Friedrich Ernst Dorn', {
    en: 'Rutherford and Owens detected a gas from thorium. Dorn studied one from radium. The two gases turned out to be different isotopes of radon.',
    sv: 'Rutherford och Owens upptäckte en gas från torium. Dorn undersökte en gas från radium. Gaserna visade sig vara olika isotoper av radon.',
    el: 'Οι Rutherford και Owens ανίχνευσαν αέριο από θόριο. Ο Dorn μελέτησε ένα αέριο από ράδιο. Αποδείχθηκε ότι τα δύο αέρια ήταν διαφορετικά ισότοπα του ραδονίου.',
  }),
  Fr: entry('1939', 'Marguerite Perey', {
    en: 'At the Curie Institute in Paris, Perey removed the known impurities from actinium. A stubborn trace of unexplained radiation gave away element 87.',
    sv: 'Vid Curieinstitutet i Paris avlägsnade Perey kända föroreningar ur aktinium. Ett envist spår av oförklarad strålning avslöjade grundämne 87.',
    el: 'Στο Ινστιτούτο Κιουρί στο Παρίσι η Perey αφαίρεσε τις γνωστές προσμείξεις από ακτίνιο. Ένα επίμονο ίχνος ανεξήγητης ακτινοβολίας αποκάλυψε το στοιχείο 87.',
  }),
  Ra: entry('1898', 'Marie Curie · Pierre Curie · Gustave Bémont', {
    en: 'Their December paper described a substance that behaved much like barium. Its intense radioactivity and an unfamiliar spectral line pointed to radium.',
    sv: 'I december beskrev de ett ämne som kemiskt liknade barium. Den starka radioaktiviteten och en okänd spektrallinje pekade på radium.',
    el: 'Τον Δεκέμβριο περιέγραψαν μια ουσία με χημική συμπεριφορά παρόμοια με του βαρίου. Η έντονη ραδιενέργεια και μια άγνωστη φασματική γραμμή αποκάλυψαν το ράδιο.',
  }, 'curie-radium'),
  Ac: entry('1899–1902', 'André-Louis Debierne · Friedrich Giesel', {
    en: 'Debierne reported actinium in Paris in 1899. Three years later Giesel independently found it in pitchblende and called it emanium.',
    sv: 'Debierne rapporterade fyndet av aktinium i Paris 1899. Tre år senare fann Giesel det oberoende i pechblände och kallade det emanium.',
    el: 'Ο Debierne ανακοίνωσε το ακτίνιο στο Παρίσι το 1899. Τρία χρόνια αργότερα ο Giesel το βρήκε ανεξάρτητα σε πισσουρανίτη και το ονόμασε emanium.',
  }),
  Th: entry('1828–1829', 'Jöns Jacob Berzelius', {
    en: 'An amateur mineralogist sent Berzelius an unusual Norwegian rock. The mineral became known as thorite and the element took its name from Thor, the Norse god of thunder.',
    sv: 'En amatörmineralog skickade Berzelius en ovanlig norsk sten. Mineralet fick namnet torit och grundämnet döptes efter åskguden Tor.',
    el: 'Ένας ερασιτέχνης ορυκτολόγος έστειλε στον Berzelius μια ασυνήθιστη νορβηγική πέτρα. Το ορυκτό ονομάστηκε θορίτης και το στοιχείο πήρε το όνομα του Θορ, του σκανδιναβικού θεού της βροντής.',
  }),
  Pa: entry('1913', 'Kasimir Fajans · Oswald Göhring', {
    en: 'The pair detected a short-lived form. In 1917–1918 Lise Meitner and Otto Hahn, and independently Frederick Soddy and John Cranston, identified a much longer-lived isotope.',
    sv: 'De upptäckte en kortlivad form. Åren 1917–1918 identifierade Lise Meitner och Otto Hahn och, oberoende av dem, Frederick Soddy och John Cranston en betydligt mer långlivad isotop.',
    el: 'Οι δύο ερευνητές ανίχνευσαν μια βραχύβια μορφή. Το 1917–1918 οι Lise Meitner και Otto Hahn και, ανεξάρτητα, οι Frederick Soddy και John Cranston αναγνώρισαν ένα πολύ πιο μακρόβιο ισότοπο.',
  }, 'gdch-91'),
  U: entry('1789', 'Martin Heinrich Klaproth', {
    en: 'Klaproth named his find after the planet Uranus. What he thought was the metal was an oxide. Eugène-Melchior Péligot isolated the metal in 1841.',
    sv: 'Klaproth döpte fyndet efter planeten Uranus. Det han trodde var metallen var en oxid. Eugène-Melchior Péligot isolerade metallen 1841.',
    el: 'Ο Klaproth έδωσε στο στοιχείο το όνομα του πλανήτη Ουρανού. Το υλικό που θεωρούσε μέταλλο ήταν οξείδιο. Ο Eugène-Melchior Péligot απομόνωσε το μέταλλο το 1841.',
  }),
  Np: entry('1940', 'Edwin McMillan · Philip Abelson', {
    en: 'At Berkeley they identified the first confirmed element beyond uranium. They followed the order of the planets and named it after Neptune, the next planet out from Uranus.',
    sv: 'I Berkeley identifierade de det första bekräftade grundämnet efter uran. De följde planeternas ordning och döpte det efter Neptunus, planeten utanför Uranus.',
    el: 'Στο Μπέρκλεϊ επιβεβαίωσαν το πρώτο στοιχείο πέρα από το ουράνιο. Ακολουθώντας τη σειρά των πλανητών το ονόμασαν από τον Ποσειδώνα, τον επόμενο πλανήτη μετά τον Ουρανό.',
  }),
  Pu: entry('1940–1941', 'Glenn Seaborg · Arthur Wahl · Joseph Kennedy · Edwin McMillan', {
    en: 'The team produced plutonium in December 1940 and chemically identified it early in 1941. The name continued a planetary sequence from Uranus to Neptune to Pluto.',
    sv: 'Gruppen framställde plutonium i december 1940 och identifierade det kemiskt i början av 1941. Namnet fortsatte planetföljden Uranus, Neptunus och Pluto.',
    el: 'Η ομάδα παρήγαγε πλουτώνιο τον Δεκέμβριο του 1940 και το ταυτοποίησε χημικά στις αρχές του 1941. Το όνομα συνέχισε τη σειρά των πλανητών Ουρανός, Ποσειδώνας και Πλούτωνας.',
  }),
  Am: entry('1944', 'Glenn Seaborg · Ralph James · Leon Morgan · Albert Ghiorso', {
    en: 'The Chicago team found element 95 after they had already identified its neighbor, element 96. The two discoveries came in reverse numerical order.',
    sv: 'Forskarna i Chicago hittade grundämne 95 först efter att de identifierat grannen med nummer 96. Upptäckterna kom alltså i omvänd nummerordning.',
    el: 'Η ομάδα στο Σικάγο βρήκε το στοιχείο 95 αφού είχε ήδη εντοπίσει το γειτονικό του στοιχείο 96. Οι ανακαλύψεις έγιναν με αντίστροφη αριθμητική σειρά.',
  }),
  Cm: entry('1944', 'Glenn Seaborg · Ralph James · Albert Ghiorso', {
    en: 'The team named curium for Marie and Pierre Curie. In 1945 Seaborg let the news slip on a children’s radio quiz before the formal announcement.',
    sv: 'Gruppen döpte curium efter Marie och Pierre Curie. År 1945 berättade Seaborg om upptäckten i ett frågeprogram för barn i radio före det officiella tillkännagivandet.',
    el: 'Η ομάδα ονόμασε το κιούριο προς τιμήν της Μαρί και του Πιερ Κιουρί. Το 1945 ο Seaborg αποκάλυψε την είδηση σε παιδικό ραδιοφωνικό παιχνίδι πριν από την επίσημη ανακοίνωση.',
  }),
  Bk: entry('1949', 'Stanley Thompson · Albert Ghiorso · Glenn Seaborg', {
    en: 'The team named berkelium for the city where they made it. Nine years passed before researchers had enough to see with the naked eye.',
    sv: 'Forskarna gav berkelium namn efter staden där de framställde det. Det tog nio år att få ihop så mycket att det syntes för blotta ögat.',
    el: 'Οι ερευνητές έδωσαν στο μπερκέλιο το όνομα της πόλης όπου το παρήγαγαν. Πέρασαν εννέα χρόνια μέχρι να συγκεντρώσουν ποσότητα ορατή με γυμνό μάτι.',
  }),
  Cf: entry('1950', 'Stanley Thompson · Kenneth Street Jr. · Albert Ghiorso · Glenn Seaborg', {
    en: 'About 5,000 atoms were enough for the Berkeley team to identify the new element. Its name honors both the university and the state of California.',
    sv: 'Omkring 5 000 atomer räckte för att forskarna i Berkeley skulle kunna identifiera grundämnet. Namnet hedrar både universitetet och delstaten Kalifornien.',
    el: 'Περίπου 5.000 άτομα αρκούσαν για να αναγνωρίσει η ομάδα του Μπέρκλεϊ το νέο στοιχείο. Το όνομα τιμά τόσο το πανεπιστήμιο όσο και την πολιτεία της Καλιφόρνιας.',
  }),
  Es: entry('1952', 'Albert Ghiorso · Berkeley, Argonne & Los Alamos', {
    en: 'Researchers identified traces in debris from a Pacific nuclear test. By 1961 they could weigh a visible sample of just ten millionths of a gram.',
    sv: 'Forskare fann spår i rester från ett kärnvapenprov i Stilla havet. År 1961 kunde de väga ett synligt prov på bara tio miljondels gram.',
    el: 'Οι ερευνητές εντόπισαν ίχνη σε κατάλοιπα πυρηνικής δοκιμής στον Ειρηνικό. Το 1961 μπόρεσαν να ζυγίσουν ένα ορατό δείγμα μόλις δέκα εκατομμυριοστών του γραμμαρίου.',
  }),
  Fm: entry('1952–1953', 'Albert Ghiorso · Berkeley, Argonne & Los Alamos', {
    en: 'The same test debris that yielded einsteinium also contained element 100. Its discovery remained secret until 1955. The name honors Enrico Fermi.',
    sv: 'I samma provrester som gav einsteinium fanns även grundämne 100. Upptäckten hölls hemlig till 1955. Namnet hedrar Enrico Fermi.',
    el: 'Στα ίδια κατάλοιπα δοκιμής που έδωσαν το αϊνσταΐνιο βρέθηκε και το στοιχείο 100. Η ανακάλυψη έμεινε μυστική μέχρι το 1955. Το όνομα τιμά τον Enrico Fermi.',
  }),
  Md: entry('1955–1958', 'Albert Ghiorso · Bernard Harvey · Gregory Choppin · Stanley Thompson · Glenn Seaborg', {
    en: 'One overnight experiment at Berkeley in 1955 yielded just 17 atoms. Follow-up work in 1958 secured the identification of the element named for Mendeleev.',
    sv: 'Ett nattligt försök i Berkeley 1955 gav bara 17 atomer. Nya försök 1958 säkrade identifieringen av grundämnet som fick namn efter Mendelejev.',
    el: 'Ένα ολονύχτιο πείραμα στο Μπέρκλεϊ το 1955 έδωσε μόλις 17 άτομα. Το 1958 νέα πειράματα επιβεβαίωσαν την ταυτότητα του στοιχείου που τιμά τον Μεντελέγιεφ.',
  }, 'twg-1993'),
  No: entry('1965–1966', 'JINR · Dubna', {
    en: 'An early Stockholm claim gave nobelium its name. The name survived even though the decisive evidence came from two papers published by the Dubna team in 1966.',
    sv: 'Ett tidigt anspråk från Stockholm gav nobelium dess namn. Namnet blev kvar trots att de avgörande beläggen kom i två artiklar från Dubna 1966.',
    el: 'Το όνομα προτάθηκε έπειτα από μια πρώιμη ανακοίνωση στη Στοκχόλμη. Διατηρήθηκε παρότι οι καθοριστικές αποδείξεις ήρθαν από δύο εργασίες της ομάδας της Ντούμπνα το 1966.',
  }, 'twg-1993'),
  Lr: entry('1961–1971', 'Berkeley · JINR Dubna', {
    en: 'It took a decade of work in two laboratories to settle the identity of element 103. Its name honors Ernest Lawrence, inventor of the cyclotron.',
    sv: 'Det tog två laboratorier ett årtionde att säkert identifiera grundämne 103. Namnet hedrar Ernest Lawrence som uppfann cyklotronen.',
    el: 'Χρειάστηκε μια δεκαετία εργασίας σε δύο εργαστήρια για τη βέβαιη αναγνώριση του στοιχείου 103. Το όνομα τιμά τον Ernest Lawrence, εφευρέτη του κυκλοτρονίου.',
  }, 'twg-1993'),
  Rf: entry('1964–1969', 'JINR Dubna · Berkeley', {
    en: 'Dubna reported element 104 in 1964. Independent evidence from both laboratories in 1969 led to shared credit. The name honors Ernest Rutherford.',
    sv: 'Dubna rapporterade grundämne 104 år 1964. Oberoende belägg från båda laboratorierna 1969 ledde till att de fick dela äran. Namnet hedrar Ernest Rutherford.',
    el: 'Η Ντούμπνα ανακοίνωσε το στοιχείο 104 το 1964. Ανεξάρτητα ευρήματα των δύο εργαστηρίων το 1969 οδήγησαν σε κοινή αναγνώριση. Το όνομα τιμά τον Ernest Rutherford.',
  }, 'twg-1993'),
  Db: entry('1968–1970', 'JINR Dubna · Berkeley', {
    en: 'Both teams earned credit for element 105 but proposed different names. The final choice in 1997 honored Dubna, home of the Russian laboratory.',
    sv: 'Båda grupperna fick äran för grundämne 105 men föreslog olika namn. Det slutliga valet 1997 hedrade Dubna där det ryska laboratoriet ligger.',
    el: 'Και οι δύο ομάδες αναγνωρίστηκαν για την ανακάλυψη του στοιχείου 105, αλλά πρότειναν διαφορετικά ονόματα. Η τελική επιλογή το 1997 τίμησε την Ντούμπνα, έδρα του ρωσικού εργαστηρίου.',
  }, 'twg-1993', 'transfermium-names'),
  Sg: entry('1974', 'Albert Ghiorso · E. Kenneth Hulet · Berkeley & Livermore', {
    en: 'The collaboration chose to honor Glenn Seaborg. He lived to see his own name on the periodic table.',
    sv: 'Forskarna ville hedra Glenn Seaborg. Han fick själv se sitt namn i det periodiska systemet.',
    el: 'Οι συνεργαζόμενες ομάδες επέλεξαν να τιμήσουν τον Glenn Seaborg. Πρόλαβε να δει το όνομά του στον περιοδικό πίνακα.',
  }, 'seaborgium-lbl'),
  Bh: entry('1981', 'Peter Armbruster · Gottfried Münzenberg · GSI Darmstadt', {
    en: 'Earlier work in Dubna hinted at element 107. The Darmstadt team supplied convincing evidence and chose a name honoring Danish physicist Niels Bohr.',
    sv: 'Tidigare försök i Dubna tydde på grundämne 107. Forskarna i Darmstadt lade fram övertygande belägg och valde ett namn som hedrar den danske fysikern Niels Bohr.',
    el: 'Παλαιότερα πειράματα στην Ντούμπνα είχαν δώσει ενδείξεις για το στοιχείο 107. Η ομάδα του Ντάρμστατ έδωσε πειστικές αποδείξεις και επέλεξε όνομα προς τιμήν του Δανού φυσικού Niels Bohr.',
  }, 'twg-1993'),
  Hs: entry('1984', 'Peter Armbruster · Gottfried Münzenberg · GSI Darmstadt', {
    en: 'The researchers chose a local name for element 108. Hassia is Latin for Hesse, the German state where their laboratory stands.',
    sv: 'Forskarna valde ett lokalt namn på grundämne 108. Hassia är latin för Hessen, det tyska förbundsland där laboratoriet ligger.',
    el: 'Οι ερευνητές επέλεξαν ένα τοπικό όνομα για το στοιχείο 108. Hassia είναι το λατινικό όνομα της Έσσης, του γερμανικού κρατιδίου όπου βρίσκεται το εργαστήριο.',
  }, 'twg-1993'),
  Mt: entry('1982', 'Peter Armbruster · Gottfried Münzenberg · GSI Darmstadt', {
    en: 'After a week of searching, the team detected a single atom. It decayed within milliseconds. The name honors physicist Lise Meitner.',
    sv: 'Efter en veckas sökande upptäckte gruppen en enda atom. Den sönderföll inom några millisekunder. Namnet hedrar fysikern Lise Meitner.',
    el: 'Ύστερα από μια εβδομάδα αναζήτησης η ομάδα ανίχνευσε ένα μοναδικό άτομο. Διασπάστηκε μέσα σε χιλιοστά του δευτερολέπτου. Το όνομα τιμά τη φυσικό Lise Meitner.',
  }, 'twg-1993'),
  Ds: entry('1994', 'Sigurd Hofmann · GSI Darmstadt', {
    en: 'The team identified isotope 269. Its choice of name put the city of Darmstadt on the periodic table alongside its home state, already represented by hassium.',
    sv: 'Gruppen identifierade isotop 269. Med namnvalet fick staden Darmstadt en plats i det periodiska systemet bredvid hemregionen Hessen som redan representerades av hassium.',
    el: 'Η ομάδα αναγνώρισε το ισότοπο 269. Με την επιλογή του ονόματος η πόλη του Ντάρμστατ απέκτησε θέση στον περιοδικό πίνακα, όπου το κρατίδιό της ήδη εκπροσωπούσε το χάσιο.',
  }),
  Rg: entry('1994', 'GSI Darmstadt', {
    en: 'The first few atoms lasted only milliseconds. A decade later element 111 officially took the name of Wilhelm Conrad Röntgen, discoverer of X-rays.',
    sv: 'De första atomerna fanns bara i några millisekunder. Ett årtionde senare fick grundämne 111 officiellt namn efter Wilhelm Conrad Röntgen som upptäckte röntgenstrålningen.',
    el: 'Τα πρώτα άτομα έζησαν μόλις χιλιοστά του δευτερολέπτου. Μια δεκαετία αργότερα το στοιχείο 111 πήρε επίσημα το όνομα του Wilhelm Conrad Röntgen, που ανακάλυψε τις ακτίνες Χ.',
  }),
  Cn: entry('1996', 'Sigurd Hofmann · GSI Darmstadt', {
    en: 'Two weeks of observations led to the announcement of element 112. Its name honors Nicolaus Copernicus, the astronomer who placed the Sun at the center of the planetary system.',
    sv: 'Två veckors observationer ledde till beskedet om grundämne 112. Namnet hedrar astronomen Nicolaus Copernicus som placerade solen i planetsystemets centrum.',
    el: 'Δύο εβδομάδες παρατηρήσεων οδήγησαν στην ανακοίνωση του στοιχείου 112. Το όνομα τιμά τον Νικόλαο Κοπέρνικο, τον αστρονόμο που έθεσε τον Ήλιο στο κέντρο του πλανητικού συστήματος.',
  }),
  Nh: entry('2004–2012', 'Kōsuke Morita · RIKEN', {
    en: 'The team observed an atom in 2004, another in 2005 and a third in 2012. The name comes from Nihon, a Japanese name for Japan.',
    sv: 'Gruppen observerade en atom 2004, en till 2005 och en tredje 2012. Namnet kommer från Nihon, ett japanskt namn på Japan.',
    el: 'Η ομάδα παρατήρησε ένα άτομο το 2004, δεύτερο το 2005 και τρίτο το 2012. Το όνομα προέρχεται από το Νιχόν, μια ιαπωνική ονομασία της Ιαπωνίας.',
  }, 'riken-113', 'iupac-discovery'),
  Fl: entry('1998–1999', 'JINR Dubna · Lawrence Livermore', {
    en: 'The collaborators reported their first candidate atom in 1999 after a 1998 experiment. The name honors the Flerov Laboratory of Nuclear Reactions in Dubna.',
    sv: 'Efter ett försök 1998 rapporterade forskarna 1999 den första möjliga atomen. Namnet hedrar Flerovlaboratoriet för kärnreaktioner i Dubna.',
    el: 'Μετά από πείραμα του 1998 οι ερευνητές ανακοίνωσαν το 1999 την πρώτη πιθανή ανίχνευση ενός ατόμου. Το όνομα τιμά το Εργαστήριο Πυρηνικών Αντιδράσεων Φλιόροφ στην Ντούμπνα.',
  }, 'llnl-discovery', 'iupac-2012'),
  Mc: entry('2003–2015', 'JINR Dubna · Lawrence Livermore · Oak Ridge', {
    en: 'Dubna and Livermore reported early evidence from 2003. Work with Oak Ridge from 2010 secured recognition. The name honors the Moscow region where Dubna lies.',
    sv: 'Dubna och Livermore rapporterade tidiga tecken från 2003. Samarbetet med Oak Ridge från 2010 säkrade erkännandet. Namnet hedrar Moskvaområdet där Dubna ligger.',
    el: 'Η Ντούμπνα και το Λίβερμορ ανέφεραν πρώτες ενδείξεις από το 2003. Η συνεργασία με το Όουκ Ριτζ από το 2010 εξασφάλισε την αναγνώριση. Το όνομα τιμά την περιφέρεια της Μόσχας, όπου βρίσκεται η Ντούμπνα.',
  }, 'llnl-discovery', 'iupac-discovery'),
  Lv: entry('2000', 'JINR Dubna · Lawrence Livermore', {
    en: 'The partners observed element 116 in Dubna. When the name became official in 2012 it honored the California laboratory on the other side of the collaboration.',
    sv: 'Forskarna observerade grundämne 116 i Dubna. Namnet som blev officiellt 2012 hedrade samarbetspartnerns laboratorium i Kalifornien.',
    el: 'Οι ερευνητές παρατήρησαν το στοιχείο 116 στην Ντούμπνα. Το όνομα που εγκρίθηκε το 2012 τίμησε το συνεργαζόμενο εργαστήριο στην Καλιφόρνια.',
  }, 'iupac-2012'),
  Ts: entry('2010', 'JINR Dubna · Lawrence Livermore · Oak Ridge', {
    en: 'The first report appeared in 2010. The name honors Tennessee, home of Oak Ridge. Its English ending follows the other halogens, such as chlorine and iodine.',
    sv: 'Den första rapporten kom 2010. Namnet hedrar Tennessee där Oak Ridge ligger. Det engelska namnet tennessine har samma ändelse som andra halogener, till exempel chlorine och iodine.',
    el: 'Η πρώτη ανακοίνωση έγινε το 2010. Το όνομα τιμά το Τενεσί, όπου βρίσκεται το Όουκ Ριτζ. Η αγγλική κατάληξη του tennessine ακολουθεί άλλα αλογόνα όπως το chlorine και το iodine.',
  }, 'iupac-discovery', 'iupac-2016'),
  Og: entry('2006', 'JINR Dubna · Lawrence Livermore', {
    en: 'The team reported three atoms in 2006. Ten years later the element at the end of the seventh row was named for physicist Yuri Oganessian during his lifetime.',
    sv: 'Forskarna rapporterade tre atomer 2006. Tio år senare fick det sista grundämnet i sjunde raden namn efter fysikern Jurij Oganessian medan han ännu levde.',
    el: 'Η ομάδα ανακοίνωσε τρία άτομα το 2006. Δέκα χρόνια αργότερα το τελευταίο στοιχείο της έβδομης σειράς πήρε το όνομα του φυσικού Γιούρι Ογκανεσιάν ενώ εκείνος ήταν ακόμη εν ζωή.',
  }, 'llnl-118', 'iupac-discovery', 'iupac-2016'),
}

if (Object.keys(historyBySymbol).length !== elements.length) throw new Error('Unexpected number of element histories')
for (const { symbol } of elements) {
  const history = historyBySymbol[symbol]
  if (!history || (history.period === null) !== (history.credit === null)) {
    throw new Error(`Missing discovery information for ${symbol}`)
  }
  for (const language of ['en', 'sv', 'el'] as const) {
    if (!history.story[language]?.trim()) throw new Error(`Missing ${language} history for ${symbol}`)
  }
  for (const id of history.sourceIds) {
    if (!contextSourceById[id]) throw new Error(`Unknown history source ${id} for ${symbol}`)
  }
}
