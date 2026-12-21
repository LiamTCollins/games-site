import { indexForDay, GROWTH_DAY, LEGACY_COUNTS } from '../utils/daily.js'
// Distantle: two cities are shown, you guess the distance between them in km.
export const cities = [
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'Paris', lat: 48.8566, lon: 2.3522 },
  { name: 'London', lat: 51.5074, lon: -0.1278 },
  { name: 'New York', lat: 40.7128, lon: -74.0060 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
  { name: 'Cairo', lat: 30.0444, lon: 31.2357 },
  { name: 'Rio de Janeiro', lat: -22.9068, lon: -43.1729 },
  { name: 'Moscow', lat: 55.7558, lon: 37.6173 },
  { name: 'Beijing', lat: 39.9042, lon: 116.4074 },
  { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
  { name: 'Cape Town', lat: -33.9249, lon: 18.4241 },
  { name: 'Buenos Aires', lat: -34.6037, lon: -58.3816 },
  { name: 'Mexico City', lat: 19.4326, lon: -99.1332 },
  { name: 'Los Angeles', lat: 34.0522, lon: -118.2437 },
  { name: 'Toronto', lat: 43.6532, lon: -79.3832 },
  { name: 'Berlin', lat: 52.5200, lon: 13.4050 },
  { name: 'Madrid', lat: 40.4168, lon: -3.7038 },
  { name: 'Rome', lat: 41.9028, lon: 12.4964 },
  { name: 'Istanbul', lat: 41.0082, lon: 28.9784 },
  { name: 'Bangkok', lat: 13.7563, lon: 100.5018 },
  { name: 'Seoul', lat: 37.5665, lon: 126.9780 },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708 },
  { name: 'Jakarta', lat: -6.2088, lon: 106.8456 },
  { name: 'Lagos', lat: 6.5244, lon: 3.3792 },
  { name: 'Nairobi', lat: -1.2921, lon: 36.8219 },
  { name: 'Tehran', lat: 35.6892, lon: 51.3890 },
  { name: 'Karachi', lat: 24.8607, lon: 67.0011 },
  { name: 'Lima', lat: -12.0464, lon: -77.0428 },
  { name: 'Bogota', lat: 4.7110, lon: -74.0721 },
  { name: 'Santiago', lat: -33.4489, lon: -70.6693 },
  { name: 'Athens', lat: 37.9838, lon: 23.7275 },
  { name: 'Vienna', lat: 48.2082, lon: 16.3738 },
  { name: 'Stockholm', lat: 59.3293, lon: 18.0686 },
  { name: 'Helsinki', lat: 60.1699, lon: 24.9384 },
  { name: 'Reykjavik', lat: 64.1466, lon: -21.9426 },
  { name: 'Auckland', lat: -36.8485, lon: 174.7633 },
  { name: 'Honolulu', lat: 21.3099, lon: -157.8581 },
  { name: 'Anchorage', lat: 61.2181, lon: -149.9003 },
  { name: 'Vladivostok', lat: 43.1198, lon: 131.8869 },
  { name: 'Chicago', lat: 41.8781, lon: -87.6298 },
  { name: 'Miami', lat: 25.7617, lon: -80.1918 },
  { name: 'San Francisco', lat: 37.7749, lon: -122.4194 },
  { name: 'Vancouver', lat: 49.2827, lon: -123.1207 },
  { name: 'Montreal', lat: 45.5017, lon: -73.5673 },
  { name: 'Havana', lat: 23.1136, lon: -82.3666 },
  { name: 'Caracas', lat: 10.4806, lon: -66.9036 },
  { name: 'Quito', lat: -0.1807, lon: -78.4678 },
  { name: 'Dublin', lat: 53.3498, lon: -6.2603 },
  { name: 'Amsterdam', lat: 52.3676, lon: 4.9041 },
  { name: 'Brussels', lat: 50.8503, lon: 4.3517 },
  { name: 'Lisbon', lat: 38.7223, lon: -9.1393 },
  { name: 'Barcelona', lat: 41.3851, lon: 2.1734 },
  { name: 'Munich', lat: 48.1351, lon: 11.5820 },
  { name: 'Zurich', lat: 47.3769, lon: 8.5417 },
  { name: 'Warsaw', lat: 52.2297, lon: 21.0122 },
  { name: 'Prague', lat: 50.0755, lon: 14.4378 },
  { name: 'Budapest', lat: 47.4979, lon: 19.0402 },
  { name: 'Kyiv', lat: 50.4501, lon: 30.5234 },
  { name: 'Tel Aviv', lat: 32.0853, lon: 34.7818 },
  { name: 'Baghdad', lat: 33.3152, lon: 44.3661 },
  { name: 'Riyadh', lat: 24.7136, lon: 46.6753 },
  { name: 'Delhi', lat: 28.6139, lon: 77.2090 },
  { name: 'Shanghai', lat: 31.2304, lon: 121.4737 },
  { name: 'Hong Kong', lat: 22.3193, lon: 114.1694 },
  { name: 'Manila', lat: 14.5995, lon: 120.9842 },
  { name: 'Hanoi', lat: 21.0285, lon: 105.8542 },
  { name: 'Casablanca', lat: 33.5731, lon: -7.5898 },
  { name: 'Accra', lat: 5.6037, lon: -0.1870 },
  { name: 'Addis Ababa', lat: 9.0320, lon: 38.7421 },
  { name: 'Johannesburg', lat: -26.2041, lon: 28.0473 },
  { name: 'Perth', lat: -31.9505, lon: 115.8605 },
  { name: 'Melbourne', lat: -37.8136, lon: 144.9631 },
  { name: 'Wellington', lat: -41.2865, lon: 174.7762 },
  { name: 'Sao Paulo', lat: -23.5505, lon: -46.6333 },
  { name: 'Brasilia', lat: -15.8267, lon: -47.9218 },
  // Added December 2026 (see LEGACY_COUNTS in src/lib/utils/daily.js)
  { name: "Kinshasa", lat: -4.3219, lon: 15.3119 },
  { name: "Dakar", lat: 14.6928, lon: -17.4467 },
  { name: "Dhaka", lat: 23.7644, lon: 90.3889 },
  { name: "Kathmandu", lat: 27.71, lon: 85.32 },
  { name: "Kuala Lumpur", lat: 3.1478, lon: 101.6953 },
  { name: "Taipei", lat: 25.0375, lon: 121.5625 },
  { name: "Ulaanbaatar", lat: 47.9219, lon: 106.9153 },
  { name: "Tashkent", lat: 41.3111, lon: 69.2797 },
  { name: "Suva", lat: -18.1368, lon: 178.4253 },
  { name: "La Paz", lat: -16.4958, lon: -68.1333 },
  { name: "Montevideo", lat: -34.9056, lon: -56.1842 },
  { name: "Panama City", lat: 8.9711, lon: -79.5347 },
]

export function haversineKm(a, b) {
  const R = 6371
  const toRad = d => d * Math.PI / 180
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lon - a.lon)
  const sa = Math.sin(dLat/2)**2 + Math.cos(toRad(a.lat))*Math.cos(toRad(b.lat))*Math.sin(dLon/2)**2
  return 2 * R * Math.asin(Math.sqrt(sa))
}

// Deterministic daily city pair from city list, using day index
export function getDailyPair(dayIndex) {
  const n = cities.length
  const i = indexForDay(dayIndex, n, 'distantle')
  // Before the list grew, pairs used the original list length (see daily.js).
  const m = dayIndex < GROWTH_DAY ? LEGACY_COUNTS.distantle : n
  // pick a second city far enough away so it's a meaningful question
  const offset = 7 + (dayIndex % 23)
  const j = (i + offset) % m
  return [cities[i], cities[j === i ? (i + 1) % m : j]]
}
