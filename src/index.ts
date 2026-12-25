import zonesData from '../data/zones.json';
import airportsData from '../data/airports.json';
import busTerminalsData from '../data/bus-terminals.json';
import provincesData from '../data/provinces.json';

export interface TourismZone {
  name: string;
  city: string;
  parentCity: string | null;
  category: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  uetdsProvinceCode: string | null;
  uetdsDistrictCode: string | null;
}

export interface ProvinceSummary {
  city: string;
  plateCode: string | null;
  districts: string[];
  airports: string[];
  busTerminals: string[];
  neighborCorridors: string[];
}

export const zones: TourismZone[] = zonesData as TourismZone[];
export const airports: TourismZone[] = airportsData as TourismZone[];
export const busTerminals: TourismZone[] = busTerminalsData as TourismZone[];
export const provinces: ProvinceSummary[] = provincesData as ProvinceSummary[];

export function getProvinces(): ProvinceSummary[] {
  return provinces;
}

export function getAirports(): TourismZone[] {
  return airports;
}

export function getBusTerminals(): TourismZone[] {
  return busTerminals;
}

export function getZonesByCity(city: string): TourismZone[] {
  const q = city.trim().toLocaleLowerCase('tr-TR');
  return zones.filter((z) => z.city.toLocaleLowerCase('tr-TR') === q);
}

export function searchZones(query: string): TourismZone[] {
  const q = query.trim().toLocaleLowerCase('tr-TR');
  if (!q) return [];
  return zones.filter(
    (z) =>
      z.name.toLocaleLowerCase('tr-TR').includes(q) ||
      z.city.toLocaleLowerCase('tr-TR').includes(q)
  );
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestAirport(latitude: number, longitude: number): (TourismZone & { distanceKm: number }) | null {
  let best: (TourismZone & { distanceKm: number }) | null = null;
  for (const ap of airports) {
    const d = haversineKm(latitude, longitude, ap.latitude, ap.longitude);
    if (!best || d < best.distanceKm) {
      best = { ...ap, distanceKm: Math.round(d * 10) / 10 };
    }
  }
  return best;
}
