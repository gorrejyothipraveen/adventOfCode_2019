const input = Deno.readTextFileSync('./inputFile.txt');
const rawDataOfOrbits =  input.split('\n');
const orbits = rawDataOfOrbits.map(x => x.split(')'));
const distancesBtwOrbits = orbits.reduce((distances, orbit) => (distances[orbit[1]] = (distances[orbit[0]] || 0) + 1, distances), {});
const totalDistance = Object.values(distancesBtwOrbits).reduce((sum, distance) => sum + distance);
console.log(totalDistance)