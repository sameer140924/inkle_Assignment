export async function getWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,precipitation`;

  const response = await fetch(url);
  const data = await response.json();

  return {
    temperature: data.current.temperature_2m,
    precipitation: data.current.precipitation
  };
}
