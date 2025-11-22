export async function getPlaces(lat, lon) {
  const query = `
    [out:json];
    (
      node(around:5000, ${lat}, ${lon})["tourism"];
      way(around:5000, ${lat}, ${lon})["tourism"];
    );
    out;
  `;

  const url = "https://overpass-api.de/api/interpreter";

  const response = await fetch(url, {
    method: "POST",
    body: query
  });

  const data = await response.json();

  const names = data.elements
    .map(el => el.tags?.name)
    .filter(Boolean)
    .slice(0, 5);

  return names;
}
