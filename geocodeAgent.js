export async function getCoordinates(place) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(place)}&count=1&language=en&format=json`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    return null;
  }

  const r = data.results[0];

  return {
    lat: r.latitude,
    lon: r.longitude
  };
}
