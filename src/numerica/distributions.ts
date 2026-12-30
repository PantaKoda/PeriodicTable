import {
  lab,
  options,
  p,
  normal,
  seq,
  sum,
  mean,
  variance,
  histogram,
  average,
  varianceName,
  blue,
  gold,
  tau,
  type Rng,
  type Point,
  type Param,
  type Lab,
} from './core.ts'

const { exp, log, sqrt, PI } = Math
export function gammaLog(x: number) {
  let adjust = 0
  while (x < 12) {
    adjust -= log(x)
    x++
  }
  return (
    adjust + 0.5 * log(tau) + (x - 0.5) * log(x) - x + 1 / (12 * x) - 1 / (360 * x ** 3) + 1 / (1260 * x ** 5)
  )
}
const choose = (n: number, k: number) =>
  k < 0 || k > n ? 0 : Math.round(exp(gammaLog(n + 1) - gammaLog(k + 1) - gammaLog(n - k + 1)))
export const gaussian = (z: number) => exp((-z * z) / 2) / sqrt(tau)
export const betaPDF = (a: number, b: number, x: number) =>
  x <= 0 || x >= 1
    ? 0
    : exp(gammaLog(a + b) - gammaLog(a) - gammaLog(b) + (a - 1) * log(x) + (b - 1) * Math.log1p(-x))

// All shape parameters in the atlas are integral.
const gamma = (k: number, r: Rng) => -sum(seq(k, () => log(r())))
const bern = (n: number, q: number, r: Rng) => sum(seq(n, () => +(r() < q)))
const prob = p('p', 0.1, 0.4, 0.9, 0.05),
  n = p('n', 2, 14, 30),
  rho = p('ρ', -0.95, 0.6, 0.95, 0.05)
const shapes = [p('α', 1, 3, 10), p('β', 1, 5, 10)]
const mu = p('μ', -3, 0, 3, 0.1),
  sigma = p('σ', 0.2, 1, 3, 0.1)
interface Law {
  range: Point
  pdf: (x: number) => number
  draw: () => number[]
  moments?: Point
  cdf?: (x: number) => number
}
type Spec = [string, string, string, string, string, Param[], (a: number[], r: Rng) => Law]
function binomial(n: number, p: number, r: Rng): Law {
  return {
    range: [0, n],
    moments: [n * p, n * p * (1 - p)],
    pdf: (k) => choose(n, k) * p ** k * (1 - p) ** (n - k),
    draw: () => [bern(n, p, r)],
  }
}
function beta(a: number, b: number, r: Rng): Law {
  return {
    range: [0, 1],
    moments: [a / (a + b), (a * b) / ((a + b) ** 2 * (a + b + 1))],
    pdf: (x) => betaPDF(a, b, x),
    draw: () => {
      const x = gamma(a, r)
      return [x / (x + gamma(b, r))]
    },
  }
}
const specs: Spec[] = [
  [
    'bernoulli',
    'Bernoulli',
    'One trial, two outcomes. Model a single click.|Ett försök, två utfall. Modellera ett klick.|Μία δοκιμή, δύο εκβάσεις. Μοντέλο ενός κλικ.',
    'P(X=k) = pᵏ(1−p)¹⁻ᵏ',
    'Jacob Bernoulli · Ars Conjectandi (1713)',
    [prob],
    ([q], r) => binomial(1, q, r),
  ],
  [
    'binomial',
    'Binomial|Binomialfördelning|Διωνυμική',
    'Count successes in n independent trials with the same probability.|Räkna träffar i n oberoende försök med samma sannolikhet.|Μέτρησε επιτυχίες σε n ανεξάρτητες δοκιμές με ίδια πιθανότητα.',
    'P(X=k) = C(n,k)pᵏ(1−p)ⁿ⁻ᵏ',
    'Jacob Bernoulli · Ars Conjectandi (1713)',
    [n, prob],
    ([n, q], r) => binomial(n, q, r),
  ],
  [
    'poisson',
    'Poisson',
    'Count independent arrivals in a fixed interval at a constant rate.|Räkna oberoende ankomster under ett intervall vid konstant takt.|Μέτρησε ανεξάρτητες αφίξεις σε ένα διάστημα με σταθερό ρυθμό.',
    'P(X=k) = e⁻λ λᵏ / k!',
    'Siméon Denis Poisson · 1837',
    [p('λ', 0.5, 6, 25, 0.5)],
    ([a], r) => ({
      range: [0, Math.ceil(a + 5 * sqrt(a))],
      moments: [a, a],
      pdf: (k) => exp(-a + k * log(a) - gammaLog(k + 1)),
      draw: () => {
        let x = 0,
          k = 0
        while ((x -= log(r())) <= a) k++
        return [k]
      },
    }),
  ],
  [
    'geometric',
    'Geometric|Geometrisk|Γεωμετρική',
    'Count trials up to and including the first success.|Räkna försök fram till och med första träffen.|Μέτρησε δοκιμές μέχρι και την πρώτη επιτυχία.',
    'P(X=k) = (1−p)ᵏ⁻¹p',
    'Bernoulli · Pascal',
    [prob],
    ([p], r) => ({
      range: [1, Math.ceil(6 / p)],
      moments: [1 / p, (1 - p) / p ** 2],
      pdf: (k) => p * (1 - p) ** (k - 1),
      draw: () => [Math.ceil(log(r()) / log(1 - p))],
    }),
  ],
  [
    'hypergeometric',
    'Hypergeometric|Hypergeometrisk|Υπεργεωμετρική',
    'Draw n balls without replacement from 40, of which K are gold.|Dra n kulor utan återläggning bland 40 med K guldfärgade.|Τράβηξε n μπάλες χωρίς επανατοποθέτηση από 40 με K χρυσές.',
    'P(X=k) = C(K,k) C(40−K,n−k) / C(40,n)',
    'Pierre Rémond de Montmort · Essay d’analyse sur les jeux de hazard (1708/1713)',
    [n, p('K', 1, 16, 39)],
    ([n, k], r) => ({
      range: [0, n],
      moments: [(n * k) / 40, (n * k * (40 - k) * (40 - n)) / 1600 / 39],
      pdf: (i) => (choose(k, i) * choose(40 - k, n - i)) / choose(40, n),
      draw: () => {
        let x = 0
        for (let i = 0; i < n; i++) if (r() < (k - x) / (40 - i)) x++
        return [x]
      },
    }),
  ],
  [
    'pascal',
    'Negative binomial|Negativ binomial|Αρνητική διωνυμική',
    'Count failures before r successes. Add r independent geometric waiting times and subtract r.|Räkna missar före r träffar. Summera r geometriska väntetider och dra bort r.|Μέτρησε αποτυχίες πριν από r επιτυχίες. Άθροισε r γεωμετρικούς χρόνους και αφαίρεσε r.',
    'P(X=k) = C(k+r−1,k)pʳ(1−p)ᵏ',
    'Blaise Pascal',
    [p('r', 1, 4, 10), prob],
    ([a, p], r) => ({
      range: [0, Math.ceil((a * (1 - p) + 5 * sqrt(a * (1 - p))) / p)],
      moments: [(a * (1 - p)) / p, (a * (1 - p)) / p ** 2],
      pdf: (k) => choose(k + a - 1, k) * p ** a * (1 - p) ** k,
      draw: () => [sum(seq(a, () => Math.floor(log(r()) / log(1 - p))))],
    }),
  ],
  [
    'normal',
    'Normal · Gaussian|Normalfördelning|Κανονική · Gauss',
    'Add many small independent errors and a bell shape can emerge.|Många små oberoende fel kan tillsammans bilda en klockkurva.|Το άθροισμα πολλών μικρών ανεξάρτητων σφαλμάτων μπορεί να έχει σχήμα καμπάνας.',
    'z = (x−μ)/σ    f(x) = exp(−z²/2)/(σ√(2π))',
    'In 1733 Abraham de Moivre used a bell curve to approximate the binomial distribution for a fair coin.|År 1733 använde Abraham de Moivre en klockkurva för att approximera binomialfördelningen för ett rättvist mynt.|Το 1733 ο Abraham de Moivre χρησιμοποίησε καμπύλη καμπάνας για να προσεγγίσει τη διωνυμική κατανομή ενός δίκαιου νομίσματος.',
    [mu, sigma],
    ([m, s], r) => ({
      range: [m - 4 * s, m + 4 * s],
      moments: [m, s * s],
      pdf: (x) => gaussian((x - m) / s) / s,
      draw: () => [m + s * normal(r)],
    }),
  ],
  [
    'exponential',
    'Exponential|Exponentialfördelning|Εκθετική',
    'Wait for the next arrival in a Poisson process. The waiting time is memoryless.|Vänta på nästa ankomst i en Poissonprocess. Väntetiden är minneslös.|Περίμενε την επόμενη άφιξη σε διαδικασία Poisson. Ο χρόνος αναμονής δεν έχει μνήμη.',
    'P(X>x) = exp(−λx) ⇒ f(x) = λ exp(−λx)',
    'Studying telephone traffic in 1909, A. K. Erlang connected the number of calls with the wait between them.|År 1909 studerade A. K. Erlang telefontrafik och kopplade antalet samtal till väntetiden mellan dem.|Μελετώντας την τηλεφωνική κίνηση το 1909, ο A. K. Erlang συνέδεσε το πλήθος κλήσεων με τον χρόνο μεταξύ τους.',
    [p('λ', 0.2, 1, 4, 0.2)],
    ([a], r) => ({
      range: [0, 6 / a],
      moments: [1 / a, 1 / a ** 2],
      pdf: (x) => a * exp(-a * x),
      draw: () => [-log(r()) / a],
    }),
  ],
  [
    'gamma',
    'Gamma|Gammafördelning|Γάμμα',
    'The sum of k exponential waiting times models the time to the kth event.|Summan av k exponentiella väntetider ger tiden till händelse k.|Το άθροισμα k εκθετικών χρόνων δίνει τον χρόνο έως το k-οστό γεγονός.',
    'f(x) = λᵏ xᵏ⁻¹ exp(−λx)/Γ(k)',
    'The integer shapes here give the Erlang distribution, named for telephone traffic researcher A. K. Erlang.|Med heltalsformer får vi Erlangfördelningen, uppkallad efter telefontrafikforskaren A. K. Erlang.|Οι ακέραιες τιμές σχήματος δίνουν την κατανομή Erlang, από τον ερευνητή τηλεφωνικής κίνησης A. K. Erlang.',
    [p('k', 1, 3, 12), p('λ', 0.2, 1, 4, 0.2)],
    ([a, b], r) => ({
      range: [0, (a + 6 * sqrt(a)) / b],
      moments: [a / b, a / b ** 2],
      pdf: (x) => b ** a * x ** (a - 1) * exp(-b * x - gammaLog(a)),
      draw: () => [gamma(a, r) / b],
    }),
  ],
  [
    'beta',
    'Beta|Betafördelning|Βήτα',
    'Model an unknown success probability as a fraction of two independent gamma contributions.|Beskriv en okänd sannolikhet som en andel av två oberoende gammabidrag.|Μοντελοποίησε μια πιθανότητα ως αναλογία δύο ανεξάρτητων μεταβλητών γάμμα.',
    'U/(U+V) ∼ Beta(α,β)\nf(x) = xᵅ⁻¹(1−x)ᵝ⁻¹/B(α,β)',
    'Thomas Bayes · Pierre-Simon Laplace',
    shapes,
    ([a, b], r) => beta(a, b, r),
  ],
  [
    'weibull',
    'Weibull',
    'Model lifetimes. Shape k above one means an increasing failure rate.|Modellera livslängd. Formparametern k över ett ger stigande felintensitet.|Μοντέλο διάρκειας ζωής. Για k πάνω από ένα ο ρυθμός αστοχίας αυξάνεται.',
    'F(x) = 1 − exp(−(x/λ)ᵏ)\nf(x) = F′(x)',
    'Waloddi Weibull · 1951',
    [p('k', 1, 1.8, 5, 0.1), p('λ', 0.2, 1, 4, 0.2)],
    ([k, a], r) => {
      const m = a * exp(gammaLog(1 + 1 / k))
      return {
        range: [0, a * 7 ** (1 / k)],
        moments: [m, a * a * exp(gammaLog(1 + 2 / k)) - m * m],
        pdf: (x) => (k / a) * (x / a) ** (k - 1) * exp(-((x / a) ** k)),
        draw: () => [a * (-log(r())) ** (1 / k)],
      }
    },
  ],
  [
    'cauchy',
    'Cauchy',
    'Take a ratio of two independent centered normal samples. Extreme values keep disrupting the sample mean. The population mean and variance do not exist.|Kvoten av två oberoende centrerade normalvariabler har extrema utfall. Varken väntevärde eller varians finns.|Ο λόγος δύο ανεξάρτητων κεντραρισμένων κανονικών δίνει ακραίες τιμές. Δεν ορίζονται μέση τιμή και διακύμανση.',
    'f(x) = 1 / [πγ(1 + ((x−x₀)/γ)²)]',
    'Augustin-Louis Cauchy',
    [p('x₀', -3, 0, 3, 0.1), p('γ', 0.1, 1, 3, 0.1)],
    ([m, s], r) => ({
      range: [m - 8 * s, m + 8 * s],
      pdf: (x) => 1 / PI / s / (1 + ((x - m) / s) ** 2),
      cdf: (x) => 0.5 + Math.atan((x - m) / s) / PI,
      draw: () => [m + (s * normal(r)) / normal(r)],
    }),
  ],
  [
    'gaussian2',
    'Bivariate normal|Tvådimensionell normalfördelning|Διδιάστατη κανονική',
    'Correlate two standardized measurements. Rotate the cloud by changing ρ.|Ändra korrelationen ρ för två standardiserade mätvärden.|Άλλαξε τη συσχέτιση ρ δύο τυποποιημένων μετρήσεων.',
    'X = Z₁    Y = ρZ₁ + √(1−ρ²)Z₂',
    'Francis Galton · Karl Pearson',
    [rho],
    ([p], r) => ({
      range: [-4, 4],
      moments: [0, 1],
      pdf: gaussian,
      draw: () => {
        const x = normal(r)
        return [x, p * x + sqrt(1 - p * p) * normal(r)]
      },
    }),
  ],
  [
    'dirichlet',
    'Dirichlet',
    'Split a budget among three shares. The first two are plotted and the third is 1−x−y.|Dela en budget i tre delar. Den tredje är 1−x−y.|Μοίρασε έναν προϋπολογισμό σε τρία μέρη. Το τρίτο είναι 1−x−y.',
    'Gᵢ ∼ Gamma(αᵢ,1)    Xᵢ = Gᵢ/ΣGⱼ',
    'Peter Gustav Lejeune Dirichlet',
    [...shapes, p('γ', 1, 2, 10)],
    ([a, b, c], r) => ({
      ...beta(a, b + c, r),
      draw: () => {
        const x = gamma(a, r),
          y = gamma(b, r),
          s = x + y + gamma(c, r)
        return [x / s, y / s]
      },
    }),
  ],
  [
    'multinomial',
    'Multinomial|Multinomialfördelning|Πολυωνυμική',
    'Allocate n votes among three parties. Two parties share the remaining probability equally.|Fördela n röster mellan tre partier. Två delar lika på resten av sannolikheten.|Μοίρασε n ψήφους σε τρία κόμματα. Τα δύο μοιράζονται εξίσου την υπόλοιπη πιθανότητα.',
    'P(x,y,z) = n! pˣ ((1−p)/2)ʸ⁺ᶻ / (x!y!z!)',
    'Pierre Rémond de Montmort · Essay d’analyse sur les jeux de hazard (1708/1713)',
    [n, prob],
    ([n, p], r) => ({
      ...binomial(n, p, r),
      draw: () => {
        const x = bern(n, p, r)
        return [x, bern(n - x, 0.5, r)]
      },
    }),
  ],
  [
    'wishart',
    'Wishart',
    'Accumulate outer products of standard Gaussian pairs. Compare the diagonal entries of the scatter matrix.|Summera ytterprodukter av normalfördelade par. Jämför diagonalvärdena.|Άθροισε εξωτερικά γινόμενα κανονικών ζευγών. Σύγκρινε τα διαγώνια στοιχεία του πίνακα.',
    'W = Σ zᵢ zᵢᵀ    W₁₁ ∼ χ²(n)',
    'John Wishart · 1928',
    [p('n', 3, 6, 20)],
    ([n], r) => ({
      range: [0, n + 6 * sqrt(2 * n)],
      moments: [n, 2 * n],
      pdf: (x) => (x ** (n / 2 - 1) * exp(-x / 2 - gammaLog(n / 2))) / 2 ** (n / 2),
      draw: () => {
        let a = 0,
          b = 0,
          c = 0
        for (let i = 0; i < n; i++) {
          const x = normal(r),
            y = normal(r)
          a += x * x
          b += y * y
          c += x * y
        }
        return [a, b, c]
      },
    }),
  ],
  [
    'student',
    'Multivariate Student t|Multivariat t-fördelning|Πολυμεταβλητή t',
    'A shared random scale creates joint extremes. Compare the tails with a normal cloud.|En gemensam slumpmässig skala ger samtidiga extremvärden. Jämför med normalfördelningen.|Κοινή τυχαία κλίμακα δημιουργεί ταυτόχρονες ακραίες τιμές. Σύγκρινε τις ουρές με την κανονική.',
    'T = Z / √(V/ν)    V ∼ χ²(ν)',
    'William Gosset worked at Guinness. In 1908 he published the one-dimensional t result under the name “Student”.|William Gosset arbetade på Guinness. År 1908 publicerade han resultatet för en dimension under namnet ”Student”.|Ο William Gosset εργαζόταν στη Guinness. Το 1908 δημοσίευσε το μονοδιάστατο αποτέλεσμα με το ψευδώνυμο «Student».',
    [p('ν', 3, 5, 35)],
    ([v], r) => ({
      range: [-6, 6],
      moments: [0, v / (v - 2)],
      pdf: (x) =>
        (exp(gammaLog((v + 1) / 2) - gammaLog(v / 2)) / sqrt(v * PI)) * (1 + (x * x) / v) ** (-(v + 1) / 2),
      draw: () => {
        const s = sqrt(v / sum(seq(v, () => normal(r) ** 2)))
        return [normal(r) * s, normal(r) * s]
      },
    }),
  ],
  [
    'logistic-normal',
    'Logistic normal|Logistisk normalfördelning|Λογιστική κανονική',
    'Convert correlated log odds into two proportions. The moments shown are empirical.|Omvandla korrelerade logaritmerade odds till två andelar. Momenten är empiriska.|Μετέτρεψε συσχετισμένους λογαρίθμους λόγων πιθανότητας σε αναλογίες. Οι ροπές είναι εμπειρικές.',
    'Xᵢ = 1 / (1 + exp(−Zᵢ))',
    'J. Aitchison & S. M. Shen · 1980',
    [rho, sigma],
    ([p, s], r) => ({
      range: [0, 1],
      pdf: (x) => (x <= 0 || x >= 1 ? 0 : gaussian(log(x / (1 - x)) / s) / (s * x * (1 - x))),
      draw: () => {
        const z = normal(r)
        return [z, p * z + sqrt(1 - p * p) * normal(r)].map((x) => 1 / (1 + exp(-x * s)))
      },
    }),
  ],
]

// The equation tab explains the counting argument or change of variables
// behind each formula. Paired examples focus on the plotted marginal.
const derivations: Record<string, string> = {
  bernoulli:
    'Set X to 1 with probability p and 0 otherwise. Since X² = X, both E[X] and E[X²] are p. Subtract p² to find the variance.|Sätt X till 1 med sannolikhet p och annars till 0. Eftersom X² = X är både E[X] och E[X²] lika med p. Dra bort p² för att få variansen.|Θέσε X ίσο με 1 με πιθανότητα p και αλλιώς 0. Αφού X² = X, οι E[X] και E[X²] ισούνται με p. Αφαίρεσε p² για τη διακύμανση.',
  binomial:
    'One ordered sequence with k successes has probability pᵏ(1−p)ⁿ⁻ᵏ. Choose their k positions among n in C(n,k) ways, then add those equal probabilities.|En följd med k träffar har sannolikhet pᵏ(1−p)ⁿ⁻ᵏ. Välj deras k platser bland n på C(n,k) sätt och summera sannolikheterna.|Μια σειρά με k επιτυχίες έχει πιθανότητα pᵏ(1−p)ⁿ⁻ᵏ. Υπάρχουν C(n,k) επιλογές θέσεων. Πρόσθεσε αυτές τις ίσες πιθανότητες.',
  poisson:
    'Split the interval into n trials with p = λ/n. As n grows, the binomial factors C(n,k)pᵏ and (1−p)ⁿ⁻ᵏ approach λᵏ/k! and exp(−λ).|Dela intervallet i n försök med p = λ/n. När n växer går faktorerna C(n,k)pᵏ och (1−p)ⁿ⁻ᵏ mot λᵏ/k! och exp(−λ).|Χώρισε το διάστημα σε n δοκιμές με p = λ/n. Όταν το n μεγαλώνει, οι παράγοντες C(n,k)pᵏ και (1−p)ⁿ⁻ᵏ τείνουν στα λᵏ/k! και exp(−λ).',
  geometric:
    'The first k−1 trials must fail and trial k must succeed. Independence lets us multiply those k probabilities.|De första k−1 försöken måste misslyckas och försök k måste lyckas. Oberoende gör att vi kan multiplicera sannolikheterna.|Οι πρώτες k−1 δοκιμές αποτυγχάνουν και η k πετυχαίνει. Η ανεξαρτησία επιτρέπει να πολλαπλασιάσουμε τις πιθανότητες.',
  hypergeometric:
    'Every subset of n balls has the same chance. Choose k from the K gold balls and n−k from the other 40−K. Divide by the total number of subsets.|Varje urval av n kulor är lika sannolikt. Välj k av K guldkulor och n−k av övriga 40−K. Dela med antalet möjliga urval.|Κάθε υποσύνολο n σφαιρών είναι ισοπίθανο. Διάλεξε k από τις K χρυσές και n−k από τις υπόλοιπες 40−K. Διαίρεσε με το πλήθος όλων των επιλογών.',
  pascal:
    'The last trial is a success. Distribute the k failures among the preceding k+r−1 trials, then multiply by the probability of one such sequence.|Sista försöket lyckas. Placera k missar bland de första k+r−1 försöken och multiplicera med sannolikheten för en sådan följd.|Η τελευταία δοκιμή πετυχαίνει. Τοποθέτησε τις k αποτυχίες στις προηγούμενες k+r−1 δοκιμές και πολλαπλασίασε με την πιθανότητα μιας τέτοιας σειράς.',
  normal:
    'Start with the standard bell curve. Set X = μ + σZ. Stretching its width by σ divides its height by σ so the area stays one.|Börja med standardnormalfördelningen. Sätt X = μ + σZ. När bredden multipliceras med σ delas höjden med σ för att behålla arean ett.|Ξεκίνα από την τυπική κανονική. Θέσε X = μ + σZ. Όταν το πλάτος πολλαπλασιάζεται με σ, το ύψος διαιρείται με σ ώστε το εμβαδό να μείνει ένα.',
  exponential:
    'Waiting longer than x means counting zero events in time x. Insert k = 0 into a Poisson law with mean λx, then take the negative derivative.|En väntan längre än x innebär noll händelser under tiden x. Sätt k = 0 i en Poissonfördelning med medelvärde λx och ta den negativa derivatan.|Αναμονή πάνω από x σημαίνει μηδέν γεγονότα σε χρόνο x. Θέσε k = 0 στην Poisson με μέση τιμή λx και πάρε την αντίθετη παράγωγο.',
  gamma:
    'For integer k the kth arrival occurs by x exactly when the Poisson count reaches at least k. Differentiate 1 − Σⱼ₌₀ᵏ⁻¹ exp(−λx)(λx)ʲ/j! to obtain the density.|För heltal k anländer den k:te senast vid x om antalet är minst k. Derivera 1 − Σⱼ₌₀ᵏ⁻¹ exp(−λx)(λx)ʲ/j! för att få tätheten.|Για ακέραιο k, η k-οστή άφιξη γίνεται μέχρι το x όταν το πλήθος είναι τουλάχιστον k. Παραγώγισε το 1 − Σⱼ₌₀ᵏ⁻¹ exp(−λx)(λx)ʲ/j! για την πυκνότητα.',
  beta: 'Set U = xs and V = (1−x)s for gamma variables with the same rate. The Jacobian is s. Integrating out s leaves a factor proportional to xᵅ⁻¹(1−x)ᵝ⁻¹.|Sätt U = xs och V = (1−x)s för gammavariabler med samma intensitet. Jakobideterminanten är s. Integrera bort s så återstår en faktor proportionell mot xᵅ⁻¹(1−x)ᵝ⁻¹.|Θέσε U = xs και V = (1−x)s για γάμμα με ίδιο ρυθμό. Η Ιακωβιανή είναι s. Ολοκληρώνοντας ως προς s μένει παράγοντας ανάλογος του xᵅ⁻¹(1−x)ᵝ⁻¹.',
  weibull:
    'For E exponential with rate 1, set X = λE^(1/k). Then X ≤ x exactly when E ≤ (x/λ)ᵏ. Substitute into the exponential CDF.|Låt E vara exponentialfördelad med intensitet 1. Sätt X = λE^(1/k). Då är X ≤ x precis när E ≤ (x/λ)ᵏ. Sätt in i fördelningsfunktionen för E.|Για E εκθετική με ρυθμό 1, θέσε X = λE^(1/k). Τότε X ≤ x όταν E ≤ (x/λ)ᵏ. Αντικατάστησε στην αθροιστική συνάρτηση της E.',
  cauchy:
    'For two independent standard normals the angle is uniform by rotational symmetry. Their ratio is the tangent of that angle. Differentiating arctan gives the factor 1/(1+z²).|Vinkeln för två oberoende standardnormalvariabler är likformig genom rotationssymmetri. Kvoten är vinkelns tangens. Derivatan av arctan ger faktorn 1/(1+z²).|Για δύο ανεξάρτητες τυπικές κανονικές, η γωνία είναι ομοιόμορφη λόγω συμμετρίας. Ο λόγος είναι η εφαπτομένη της. Η παράγωγος της arctan δίνει τον παράγοντα 1/(1+z²).',
  gaussian2:
    'With independent standard normals, Var(Y) = ρ² + 1−ρ² = 1. Only the shared Z₁ contributes to covariance, so Corr(X,Y) = ρ.|Med oberoende standardnormalvariabler är Var(Y) = ρ² + 1−ρ² = 1. Bara den gemensamma Z₁ bidrar till kovariansen, så Corr(X,Y) = ρ.|Για ανεξάρτητες τυπικές κανονικές, Var(Y) = ρ² + 1−ρ² = 1. Μόνο η κοινή Z₁ συμβάλλει στη συνδιακύμανση, άρα Corr(X,Y) = ρ.',
  dirichlet:
    'Combine G₂ and G₃ into a gamma variable with shape β+γ. Dividing G₁ by the total now gives X₁ ∼ Beta(α, β+γ).|Summan av G₂ och G₃ är gammafördelad med formparameter β+γ. Dividera G₁ med hela summan så får du X₁ ∼ Beta(α, β+γ).|Το άθροισμα G₂ και G₃ έχει κατανομή γάμμα με παράμετρο σχήματος β+γ. Διαιρώντας το G₁ με το σύνολο παίρνεις X₁ ∼ Beta(α, β+γ).',
  multinomial:
    'Choose x positions from n and y from the remaining n−x. The last z are fixed. Multiplying the two counts gives n!/(x!y!z!).|Välj x platser bland n och y bland återstående n−x. De sista z är givna. Produkten av antalen blir n!/(x!y!z!).|Διάλεξε x θέσεις από n και y από τις υπόλοιπες n−x. Οι τελευταίες z είναι καθορισμένες. Το γινόμενο δίνει n!/(x!y!z!).',
  wishart:
    'The first diagonal entry sums n independent squared standard normals. Each square has mean 1 and variance 2. Adding gives n and 2n.|Det första diagonalelementet summerar n oberoende kvadrerade standardnormalvariabler. Varje kvadrat har medelvärde 1 och varians 2. Summan ger n och 2n.|Το πρώτο διαγώνιο στοιχείο αθροίζει n ανεξάρτητα τετράγωνα τυπικών κανονικών. Καθένα έχει μέση τιμή 1 και διακύμανση 2. Το άθροισμα δίνει n και 2n.',
  student:
    'Condition on V. Both coordinates are then independent normals with variance ν/V. Averaging over V gives ν/(ν−2) for ν > 2.|För givet V är koordinaterna oberoende normalvariabler med varians ν/V. Medelvärdet över V ger ν/(ν−2) då ν > 2.|Για δεδομένο V, οι συντεταγμένες είναι ανεξάρτητες κανονικές με διακύμανση ν/V. Ο μέσος όρος ως προς V δίνει ν/(ν−2) για ν > 2.',
  'logistic-normal':
    'Invert the transformation to get z = ln(x/(1−x)). Multiply the normal density at z by the derivative 1/[x(1−x)] to recover the density on (0,1).|Invertera sambandet till z = ln(x/(1−x)). Multiplicera normaltätheten vid z med derivatan 1/[x(1−x)] för att få tätheten på (0,1).|Αντίστρεψε τον μετασχηματισμό για z = ln(x/(1−x)). Πολλαπλασίασε την κανονική πυκνότητα στο z με την παράγωγο 1/[x(1−x)] για την πυκνότητα στο (0,1).',
}

export const distributions: Lab[] = specs.map(([id, name, note, eq, history, params, make], j) => {
  const discrete = j < 6 || id === 'multinomial',
    multi = j >= 12
  const views = [discrete ? 'PMF' : 'PDF', 'CDF']
  if (multi) views.push('X × Y')
  const item = lab(
    1,
    id,
    name,
    note,
    eq + '\nF(x) = P(X ≤ x)   μ = E[X]   σ² = E[X²] − μ²',
    [...params, options('View|Vy|Προβολή', views, multi ? 2 : 0)],
    (v, r) => {
      const law = make(v, r),
        view = v.at(-1),
        [a, b] = law.range
      const samples = seq(5000, law.draw)
      const lo = a - (discrete ? 0.5 : 0),
        hi = b + (discrete ? 0.5 : 0)
      const bins = discrete ? b - a + 1 : 48,
        width = (hi - lo) / bins
      let cdf = 0
      const steps = discrete ? bins : 500
      const reference = seq<Point>(steps, (i) => {
        const x = lo + ((i + 0.5) * (hi - lo)) / steps,
          y = law.pdf(x)
        cdf += (y * (hi - lo)) / steps
        return [x, view === 1 ? (law.cdf?.(x) ?? cdf) : y]
      })
      return (g, t) => {
        const n = (t + 1) * 25,
          xs = samples.slice(0, n).map((s) => s[0])
        if (view === 2) {
          g.axes(lo, hi, lo, hi)
          for (const [x, y] of samples.slice(0, n))
            if (x >= lo && x <= hi && y >= lo && y <= hi) g.point(x, y, discrete ? 5 : 3, blue + '66')
        } else {
          let total = xs.filter((x) => x < lo).length
          const bars = histogram(xs, bins, lo, hi).map((v) => {
            total += v
            return view === 1 ? total / n : v / (n * width)
          })
          g.axes(lo, hi, 0, view === 1 ? 1 : 1.08 * Math.max(...bars, ...reference.map((p) => p[1])))
          g.bars(bars, blue + 'aa')
          if (discrete) reference.forEach(([x, y]) => g.point(x, y, 4, gold))
          else g.path(reference, gold)
        }
        return [
          ['n', n],
          [average, mean(xs), blue],
          [varianceName, variance(xs), blue],
          ['μ', law.moments?.[0] ?? '—', gold],
          ['σ²', law.moments?.[1] ?? '—', gold],
        ]
      }
    },
    199,
    7,
    10,
  )
  item.history = history
  item.derivation = derivations[id]
  return item
})
