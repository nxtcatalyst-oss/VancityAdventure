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
