const weights = Deno.readTextFileSync("./mass.txt");

const listOfWeights = weights.match(/\d+/g);

const massOfModule = (mass, totalMass) => {
  const weight = Math.floor(mass / 3) - 2;
  if (weight <= 0) {
    return totalMass;
  }
  totalMass = totalMass + weight;
  return massOfModule(weight, totalMass);
};

const result = listOfWeights.reduce((result, mass) => {
  result = result + massOfModule(+mass, 0);
  return result;
}, 0);

console.log(result);
