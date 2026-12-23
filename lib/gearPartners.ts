export const additionalPartners = [
  { name: 'Jackery', category: 'Portable power' },
  { name: 'EcoFlow', category: 'Portable power' },
  { name: 'ALLPOWERS', category: 'Solar power' },
  { name: 'BLUETTI', category: 'Portable power' },
  { name: 'Joolca', category: 'Camp showers' },
  { name: 'Scrubba', category: 'Travel laundry' },
  { name: 'xTool', category: 'Tools' },
  { name: 'Huffy', category: 'Bicycles' },
  { name: 'Hiboy', category: 'Electric mobility' },
  { name: 'NAVEE', category: 'Electric scooters' },
  { name: 'AVAPOW', category: 'Jump starters' },
]

export const gearPartners = [
  'Diode Dynamics', 'ICECO', 'Dog House', 'Crocodile Cloth',
  ...additionalPartners.map(({ name }) => name),
]

const logoFiles: Record<string, string> = {
  'Black Rhino': 'black-rhino',
  'Adrenaline Bumpers': 'adrenaline-bumpers',
  'Auxbeam': 'auxbeam',
  'WeBoost': 'weboost',
  'RAM': 'ram',
  'Adams Off Road': 'adams-off-road-shop',
  'Renogy': 'renogy',
  'Pacbrake': 'pacbrake',
  'Trio Flatmount': 'trio-flatmount',
  'Falken Tires': 'falken',
  'Galaxy Auto': 'galaxy-auto',
  'Victron Energy': 'victron-energy',
  'ARB': 'arb',
  'K&N Filters': 'k-and-n',
  'Diode Dynamics': 'diode-dynamics',
  'ICECO': 'iceco',
  'Dog House': 'doghouse-tents',
  'Crocodile Cloth': 'crocodile-cloth',
  'Jackery': 'jackery',
  'EcoFlow': 'ecoflow',
  'ALLPOWERS': 'allpowers',
  'BLUETTI': 'bluetti',
  'Joolca': 'joolca',
  'Scrubba': 'scrubba',
  'xTool': 'xtool',
  'Huffy': 'huffy',
  'Hiboy': 'hiboy',
  'NAVEE': 'navee',
  'AVAPOW': 'avapow',
}

export function partnerLogo(name: string, light = false) {
  if (name === 'Auxbeam') return '/images/sponsors/auxbeam.png'
  return `/images/sponsors/partners/${logoFiles[name]}${light ? '-light' : ''}.png`
}
