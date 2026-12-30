import { math } from './math'
import { distributions } from './distributions.ts'
import { probability } from './probability'
import { statistics } from './statistics'
import { mechanics } from './mechanics'
import { numerics } from './numerics'
import { fields } from './fields'
import { chaos } from './chaos'
import { bridges } from './bridges'
import { biology } from './biology'
import type { Lab } from './core.ts'

const modules = {
  math,
  probability,
  distributions,
  statistics,
  mechanics,
  numerics,
  fields,
  chaos,
  bridges,
  biology,
}
export const labs = Object.values(modules).flat()
export const byId = Object.fromEntries(labs.map((lab) => [lab.id, lab]))
export const featured = ['heart', 'lorenz', 'orbits', 'galton', 'fourier', 'pendulum', 'regression']
const first = [
  'heart',
  'lorenz',
  'orbits',
  'galton',
  'regression',
  'fourier',
  'pendulum',
  'diffusion',
  'fractal',
  'bayes',
  'slits',
  'precision',
  'flow',
]
export const catalog = [...first.map((id) => byId[id]), ...labs.filter((item) => !first.includes(item.id))]
export const atlas = new Set(distributions.map((d) => d.id))
export const links: Record<string, string[]> = {
  heart: ['lungs', 'vessels', 'oxygen', 'muscle', 'pendulum'],
  lungs: ['oxygen', 'heart', 'diffusion', 'gas'],
  vessels: ['heart', 'kidneys', 'flow', 'turbulence'],
  oxygen: ['lungs', 'heart', 'vessels', 'diffusion'],
  neuron: ['reflex', 'hearing', 'vision', 'dispersion'],
  reflex: ['neuron', 'muscle', 'pendulum'],
  muscle: ['reflex', 'heat-balance', 'heart', 'pendulum'],
  vision: ['hearing', 'neuron', 'roots', 'slits'],
  hearing: ['vision', 'neuron', 'fourier', 'dispersion'],
  kidneys: ['vessels', 'heart', 'diffusion', 'heat-balance'],
  'heat-balance': ['muscle', 'kidneys', 'sleep', 'diffusion'],
  sleep: ['neuron', 'heat-balance', 'kuramoto', 'exponential'],
  diffusion: ['walks', 'normal', 'gas', 'reaction', 'lifetimes'],
  lifetimes: ['exponential', 'poisson', 'diffusion', 'stiff'],
  orbits: ['gravity', 'stability', 'pendulum', 'adaptive'],
  regression: ['simpson', 'overfit', 'pca', 'multiple'],
  lorenz: ['pendulum', 'gravity', 'logistic', 'kuramoto'],
  fourier: ['dispersion', 'maxwell', 'slits', 'turbulence'],
  galton: ['binomial', 'normal', 'clt', 'walks'],
  bayes: ['beta', 'bernoulli', 'inference', 'binomial'],
  flow: ['turbulence', 'diffusion', 'boids', 'gas'],
}
const mixed: Record<number, string[]> = {
  0: ['fractal', 'adaptive', 'condition', 'pca'],
  1: ['diffusion', 'inference', 'bootstrap', 'simpson', 'lifetimes'],
  2: ['bayes', 'clt', 'normal', 'lln'],
  3: ['orbits', 'diffusion', 'ising', 'lorenz', 'kuramoto', 'percolation'],
  4: ['precision', 'pendulum', 'gravity', 'maxwell', 'flow'],
  5: ['gravity', 'pendulum', 'tree', 'turbulence'],
  6: ['heart', 'lungs', 'neuron', 'sleep'],
}
export const related = (item: Lab) =>
  (links[item.id] ?? [...Object.keys(links).filter((k) => links[k].includes(item.id)), ...mixed[item.group]])
    .filter((id, i, a) => id !== item.id && a.indexOf(id) === i)
    .slice(0, 5)
    .map((k) => byId[k])

export const references = [
  ['Fundamentals of Numerical Computation', 'https://fncbook.com/'],
  ['Random · Probability and Statistics', 'https://www.randomservices.org/random/'],
  [
    'OpenStax · Introductory Statistics',
    'https://openstax.org/books/introductory-statistics-2e/pages/1-introduction',
  ],
  ['OpenStax · University Physics', 'https://openstax.org/subjects/science'],
  ['Fundamentals of Numerical Computation', 'https://fncbook.com/'],
  ['Wolfram MathWorld · Dynamical Systems', 'https://mathworld.wolfram.com/topics/DynamicalSystems.html'],
  [
    'OpenStax · Anatomy and Physiology',
    'https://openstax.org/books/anatomy-and-physiology-2e/pages/1-introduction',
  ],
]
const special: Record<string, string[]> = {
  heart: [
    'OpenStax · Cardiac cycle',
    'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle',
  ],
  lungs: ['NCBI · Lung dead space', 'https://www.ncbi.nlm.nih.gov/books/NBK482501/'],
  vessels: ['NCBI · Peripheral vascular resistance', 'https://www.ncbi.nlm.nih.gov/books/NBK538308/'],
  oxygen: [
    'Dash & Bassingthwaighte · Oxygen saturation',
    'https://www.imagwiki.nibib.nih.gov/sites/default/files/Dash2010_4_0.pdf#page=2',
  ],
  neuron: [
    'NCBI · Myelination and conduction velocity',
    'https://www.ncbi.nlm.nih.gov/sites/books/NBK10921/',
  ],
  reflex: ['NCBI · Spinal stretch reflex', 'https://www.ncbi.nlm.nih.gov/sites/books/NBK551629/'],
  vision: ['OpenStax · The eye', 'https://openstax.org/books/university-physics-volume-3/pages/2-5-the-eye'],
  hearing: ['NIDCD · How do we hear?', 'https://www.nidcd.nih.gov/health/how-do-we-hear'],
  muscle: [
    'OpenStax · Forces and torques in muscles and joints',
    'https://openstax.org/books/college-physics/pages/9-6-forces-and-torques-in-muscles-and-joints',
  ],
  kidneys: [
    'NIDDK · How kidneys work',
    'https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work',
  ],
  'heat-balance': [
    'Physiological Reviews · Human temperature regulation',
    'https://pmc.ncbi.nlm.nih.gov/articles/PMC9394784/',
  ],
  sleep: ['Daily rhythms of the sleep-wake cycle', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3375033/'],
  normal: [
    'University of York · The normal distribution',
    'https://www.york.ac.uk/depts/maths/histstat/normal_history.htm',
  ],
  exponential: ['MathWorld · Erlang distribution', 'https://mathworld.wolfram.com/ErlangDistribution.html'],
  gamma: ['MathWorld · Erlang distribution', 'https://mathworld.wolfram.com/ErlangDistribution.html'],
  hypergeometric: [
    'O. Sheynin · History of probability',
    'https://www.gtfp.cs.rhul.ac.uk/sheynin/049_hist_stat.pdf#page=32',
  ],
  multinomial: [
    'O. Sheynin · History of probability',
    'https://www.gtfp.cs.rhul.ac.uk/sheynin/049_hist_stat.pdf#page=32',
  ],
  student: ['MacTutor · William Gosset', 'https://mathshistory.st-andrews.ac.uk/Biographies/Gosset/'],
  flow: ['Weber State · Lattice Boltzmann', 'https://physics.weber.edu/schroeder/fluids/default.html'],
  boids: ['Craig Reynolds · Boids', 'https://www.red3d.com/cwr/boids/'],
  lorenz: ['MathWorld · Lorenz attractor', 'https://mathworld.wolfram.com/LorenzAttractor.html'],
  logistic: ['MathWorld · Logistic map', 'https://mathworld.wolfram.com/LogisticMap.html'],
  ising: ['Scholarpedia · Ising model', 'https://scholarpedia.org/article/Ising_model%3A_exact_results'],
  maxwell: [
    'OpenStax · Maxwell’s equations',
    'https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves',
  ],
  orbits: ['Runge–Kutta methods', 'https://fncbook.com/rk/'],
  fractal: ['MathWorld · Mandelbrot set', 'https://mathworld.wolfram.com/MandelbrotSet.html'],
  bertrand: ['MathWorld · Bertrand', 'https://mathworld.wolfram.com/BertrandsProblem.html'],
  petersburg: [
    'MathWorld · St. Petersburg paradox',
    'https://mathworld.wolfram.com/SaintPetersburgParadox.html',
  ],
  regression: ['NIST · Anscombe', 'https://www.itl.nist.gov/div898/handbook/eda/section1/eda16.htm'],
  pendulum: [
    'MyPhysicsLab · Double pendulum',
    'https://www.myphysicslab.com/pendulum/double-pendulum-en.html',
  ],
}
export const reference = (item: Lab) =>
  special[item.id] ??
  (atlas.has(item.id)
    ? ['SciPy · Probability distributions', 'https://docs.scipy.org/doc/scipy/reference/stats.html']
    : references[item.group])

// Raw TypeScript is fetched locally only when the code tab opens.
const sources = import.meta.glob<string>('./*.ts', { query: '?raw', import: 'default' })
export async function sourceFor(item: Lab) {
  const key = Object.keys(modules).find((k) => modules[k as keyof typeof modules].includes(item))!
  const file = await sources['./' + key + '.ts']()
  const index = file.indexOf("'" + item.id + "'")
  return { key, file, index }
}
