import { NOMINATIM_REVERSE } from "../constants";

export const getBrowserLocation = (): Promise<{ lat: number; lon: number }> =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by this browser."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => reject(new Error(err.message || "Failed to get location")),
      { enableHighAccuracy: true, maximumAge: 10_000, timeout: 20_000 }
    );
  });

export const reverseGeocode = async (
  lat: number,
  lon: number
): Promise<string> => {
  try {
    const url = `${NOMINATIM_REVERSE}&lat=${encodeURIComponent(
      lat
    )}&lon=${encodeURIComponent(lon)}`;
    const res = await fetch(url, { headers: { "Accept-Language": "en" } });
    if (!res.ok) throw new Error(`Reverse geocode failed: ${res.status}`);
    const data = await res.json();
    const a = data?.address || {};
    const city =
      a.city ||
      a.town ||
      a.village ||
      a.municipality ||
      a.state_district ||
      a.state ||
      data?.display_name;
    return String(city || "").trim();
  } catch {
    return `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  }
};

export const forwardGeocode = async (
  location: string
): Promise<{ lat: number; lon: number } | null> => {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      location
    )}&limit=1&addressdetails=1`;
    const res = await fetch(url, { headers: { "Accept-Language": "en" } });
    if (!res.ok) throw new Error(`Forward geocode failed: ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      const result = data[0];
      return {
        lat: parseFloat(result.lat),
        lon: parseFloat(result.lon),
      };
    }
    return null;
  } catch {
    return null;
  }
};
