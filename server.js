import { getCoordinates } from "./geocodeAgent.js";
import { getWeather } from "./weatherAgent.js";
import { getPlaces } from "./placesAgent.js";

import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Where do you want to go? ", async (text) => {
  const place = text;

  const geo = await getCoordinates(place);

  if (!geo) {
    console.log("I don’t know this place exists.");
    rl.close();
    return;
  }

  const weather = await getWeather(geo.lat, geo.lon);
  const places = await getPlaces(geo.lat, geo.lon);

  console.log(`\nIn ${place}, it’s currently ${weather.temperature}°C.`);
  console.log(`Chance of rain: ${weather.precipitation}%`);

  console.log("\nPlaces you can visit:");
  places.forEach(p => console.log("- " + p));

  rl.close();
});
