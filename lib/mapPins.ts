// Daryl's video counts by country. Pins represent regions, not filming coordinates.
type Region = [name: string, longitude: number, latitude: number, videos?: number, notes?: string]
type Destination = { country: string; videos: number; regions: Region[] }

export const destinations: Destination[] = [
  { country: 'Canada', videos: 143, regions: [
    ['British Columbia', -122.96, 50.12, 134, 'Lower Mainland, Squamish, Whistler to Pemberton, Fraser Valley and Canyon, Cariboo, Shuswap, Kelowna, Manning Park and Vancouver Island'],
    ['Alberta', -118.08, 52.87, 8, 'Jasper, Athabasca Falls and the expos'],
    ['Saskatchewan', -106.67, 52.13, 1, 'Saskatoon in a -18 C prairie winter'],
  ] },
  // Use the confirmed US total. The supplied state breakdown sums to 56.
  { country: 'USA', videos: 55, regions: [
    ['Oregon', -120.5, 44], ['Washington', -120.5, 47.4],
    ['California', -119.5, 37], ['Arizona', -111.8, 34.3],
    ['Utah', -111.6, 39.3], ['Colorado', -105.5, 39],
    ['Idaho', -114.5, 44.2], ['Nevada', -116.8, 39.5],
    ['Wyoming', -107.5, 43], ['Montana', -110, 47],
    ['South Dakota', -100, 44.4], ['New Mexico', -106, 34.4],
  ] },
  { country: 'Mexico', videos: 15, regions: [
    ['Quintana Roo', -87.07, 20.63, undefined, 'Playa del Carmen, Xel-Há, Cancún and Isla Mujeres'],
  ] },
  { country: 'Costa Rica', videos: 9, regions: [['Guanacaste', -85.45, 10.5]] },
  { country: 'Jamaica', videos: 9, regions: [['Jamaica', -77.3, 18.1]] },
  { country: 'Dominican Republic', videos: 9, regions: [['Dominican Republic', -70.16, 18.74]] },
]

export const pins = destinations.flatMap(({ country, regions }) =>
  regions.map(([name, longitude, latitude]) => ({ country, name, longitude, latitude }))
)

export const channelSearch = (place: string) =>
  'https://www.youtube.com/@VancityAdventure/search?query=' + encodeURIComponent(place)
