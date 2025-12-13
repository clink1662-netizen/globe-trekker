export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
}

export interface FlightInfo {
  from: Airport;
  to: Airport;
  distance: number;
  flightTime: number;
  flightTimeFormatted: string;
}

const EARTH_RADIUS_KM = 6371;
const AVERAGE_FLIGHT_SPEED_KMH = 900; // Average commercial jet cruise speed

// Convert degrees to radians
export function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

// Convert radians to degrees
export function toDegrees(radians: number): number {
  return radians * (180 / Math.PI);
}

// Calculate great-circle distance using Haversine formula
export function calculateDistance(from: Airport, to: Airport): number {
  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);
  const deltaLat = toRadians(to.lat - from.lat);
  const deltaLon = toRadians(to.lon - from.lon);

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_KM * c;
}

// Calculate estimated flight time in hours
export function calculateFlightTime(distance: number): number {
  // Add 30 minutes for takeoff/landing
  return distance / AVERAGE_FLIGHT_SPEED_KMH + 0.5;
}

// Format flight time to hours and minutes
export function formatFlightTime(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}h ${m}m`;
}

// Get complete flight info
export function getFlightInfo(from: Airport, to: Airport): FlightInfo {
  const distance = calculateDistance(from, to);
  const flightTime = calculateFlightTime(distance);

  return {
    from,
    to,
    distance: Math.round(distance),
    flightTime,
    flightTimeFormatted: formatFlightTime(flightTime),
  };
}

// Convert lat/lon to 3D coordinates on a sphere
export function latLonToVector3(lat: number, lon: number, radius: number): [number, number, number] {
  const phi = toRadians(90 - lat);
  const theta = toRadians(lon + 180);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return [x, y, z];
}

// Generate points along a great-circle arc
export function generateGreatCirclePoints(
  from: Airport,
  to: Airport,
  numPoints: number,
  radius: number,
  arcHeight: number = 0.15
): Array<[number, number, number]> {
  const points: Array<[number, number, number]> = [];

  const lat1 = toRadians(from.lat);
  const lon1 = toRadians(from.lon);
  const lat2 = toRadians(to.lat);
  const lon2 = toRadians(to.lon);

  // Calculate angular distance
  const d = 2 * Math.asin(
    Math.sqrt(
      Math.pow(Math.sin((lat1 - lat2) / 2), 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.pow(Math.sin((lon1 - lon2) / 2), 2)
    )
  );

  for (let i = 0; i <= numPoints; i++) {
    const f = i / numPoints;

    // Interpolate along great circle
    const A = Math.sin((1 - f) * d) / Math.sin(d);
    const B = Math.sin(f * d) / Math.sin(d);

    const x = A * Math.cos(lat1) * Math.cos(lon1) + B * Math.cos(lat2) * Math.cos(lon2);
    const y = A * Math.cos(lat1) * Math.sin(lon1) + B * Math.cos(lat2) * Math.sin(lon2);
    const z = A * Math.sin(lat1) + B * Math.sin(lat2);

    const lat = Math.atan2(z, Math.sqrt(x * x + y * y));
    const lon = Math.atan2(y, x);

    // Add arc height (parabolic curve)
    const heightMultiplier = 1 + arcHeight * Math.sin(f * Math.PI);
    const [px, py, pz] = latLonToVector3(toDegrees(lat), toDegrees(lon), radius * heightMultiplier);

    points.push([px, py, pz]);
  }

  return points;
}
