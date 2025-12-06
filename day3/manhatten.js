const center = [0, 0];

const compass = {
  R: [1, 0],
  L: [-1, 0],
  U: [0, 1],
  D: [0, -1],
};

const wire1 = { x: center[0], y: center[1] , moves : 0};
const wire2 = { x: center[0], y: center[1], moves : 0 };


const pathTracer = (data, wireData) => {
  const directionsOfWire = data.match(/[RLUD]/g);
  const rangesOfWire = data.match(/\d+/g).map((x) => parseInt(x)); 
  const locations = directionsOfWire
  .map((direction, i) =>  {
   return Array.from({length : rangesOfWire[i]}, () => {
    wireData.moves++;
    const [x, y] = compass[direction];
    wireData.x = wireData.x + x;
    wireData.y = wireData.y + y;
    return [wireData.x, wireData.y, wireData.moves];
   })
  }).
  flatMap(x => x);
  return locations;
}


const firstWireData = "R75,D30,R83,U83,L12,D49,R71,U7,L72";
const firstWirePositions = pathTracer(firstWireData, wire1);


const secondWireData = "U62,R66,U55,R34,D71,R55,D58,R83";
const secondWirePositions = pathTracer(secondWireData, wire2);

const shortestOf = (list) => {
  const shortest = list.reduce((smallest, length) => {
    if(length < smallest) {
      return length;
    }
    return smallest;
  }, Infinity);
  
  return shortest;
}

const interSections = firstWirePositions.reduce((result, ele) => {
  const position = secondWirePositions.find(x => x[0] === ele[0] && x[1] === ele[1]);
  if(position) {
    result.push(position[2] + ele[2]);
  }
  return result;
}, []);

console.log(shortestOf(interSections));

const intersectingPoints = firstWirePositions.filter((ele) =>
  secondWirePositions.some(([a, b]) => a === ele[0] && b === ele[1])
);

const distances = intersectingPoints.map(x => Math.abs(x[0] - center[0]) + Math.abs(x[1] - center[1]));

// console.log(shortestOf(distances))