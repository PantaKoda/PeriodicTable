// Selected dominant routes. F. G. Kondev et al., The NUBASE2020 evaluation of nuclear properties.
// https://doi.org/10.1088/1674-1137/abddae
// Each triple is the nuclide, half-life in the stated unit and daughter.
// We follow the beta branch of Bi-212 and the metastable daughter of Th-234.
export const transitions: Record<string, [halfLife: number, unit: string, daughter: string]> = {
  'U-238': [4.463, 'Gy', 'Th-234'],
  'Th-234': [24.107, 'd', 'Pa-234m'],
  'Pa-234m': [1.159, 'min', 'U-234'],
  'U-234': [245.5, 'ky', 'Th-230'],
  'Th-230': [75.4, 'ky', 'Ra-226'],
  'Ra-226': [1.6, 'ky', 'Rn-222'],
  'Rn-222': [3.8215, 'd', 'Po-218'],
  'Po-218': [3.097, 'min', 'Pb-214'],
  'Pb-214': [27.06, 'min', 'Bi-214'],
  'Bi-214': [19.9, 'min', 'Po-214'],
  'Po-214': [163.47, 'μs', 'Pb-210'],
  'Pb-210': [22.2, 'y', 'Bi-210'],
  'Bi-210': [5.012, 'd', 'Po-210'],
  'Po-210': [138.376, 'd', 'Pb-206'],
  'Th-232': [14, 'Gy', 'Ra-228'],
  'Ra-228': [5.75, 'y', 'Ac-228'],
  'Ac-228': [6.15, 'h', 'Th-228'],
  'Th-228': [1.9125, 'y', 'Ra-224'],
  'Ra-224': [3.6316, 'd', 'Rn-220'],
  'Rn-220': [55.6, 's', 'Po-216'],
  'Po-216': [144, 'ms', 'Pb-212'],
  'Pb-212': [10.627, 'h', 'Bi-212'],
  'Bi-212': [60.55, 'min', 'Po-212'],
  'Po-212': [294.4, 'ns', 'Pb-208'],
  'Pu-239': [24.11, 'ky', 'U-235'],
  'U-235': [704, 'My', 'Th-231'],
  'Th-231': [25.52, 'h', 'Pa-231'],
  'Pa-231': [32.65, 'ky', 'Ac-227'],
  'Ac-227': [21.772, 'y', 'Th-227'],
  'Th-227': [18.693, 'd', 'Ra-223'],
  'Ra-223': [11.4352, 'd', 'Rn-219'],
  'Rn-219': [3.96, 's', 'Po-215'],
  'Po-215': [1.781, 'ms', 'Pb-211'],
  'Pb-211': [36.1628, 'min', 'Bi-211'],
  'Bi-211': [2.14, 'min', 'Tl-207'],
  'Tl-207': [4.77, 'min', 'Pb-207'],
  'H-3': [12.32, 'y', 'He-3'],
  'C-14': [5.7, 'ky', 'N-14'],
  'P-32': [14.269, 'd', 'S-32'],
  'S-35': [87.37, 'd', 'Cl-35'],
  'Co-60': [5.2714, 'y', 'Ni-60'],
  'I-131': [8.0249, 'd', 'Xe-131'],
  'Sr-90': [28.91, 'y', 'Y-90'],
  'Y-90': [64.05, 'h', 'Zr-90'],
}

export function pathFrom(start: string) {
  const route = [start]
  while (transitions[start]) {
    start = transitions[start][2]
    if (route.includes(start)) throw new Error('Cycle in decay route')
    route.push(start)
  }
  return route
}
