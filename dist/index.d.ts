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

export declare const zones: TourismZone[];
export declare const airports: TourismZone[];
export declare const busTerminals: TourismZone[];
export declare const provinces: ProvinceSummary[];

export declare function getProvinces(): ProvinceSummary[];
export declare function getAirports(): TourismZone[];
export declare function getBusTerminals(): TourismZone[];
export declare function getZonesByCity(city: string): TourismZone[];
export declare function searchZones(query: string): TourismZone[];
export declare function findNearestAirport(
  latitude: number,
  longitude: number
): (TourismZone & { distanceKm: number }) | null;
