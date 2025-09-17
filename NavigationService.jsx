export async function getNavigation(destination) {
  const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${destination}+Jharkhand`);
  const data = await res.json();

  if (!data.length) return "Sorry, I couldn't find that location in Jharkhand.";
  
  const place = data[0];
  return `Here's the location of "${destination}":\n\n📍 ${place.display_name}\n🌐 Latitude: ${place.lat}, Longitude: ${place.lon}`;
}
