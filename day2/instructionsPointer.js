const data = Deno.readTextFileSync("./input.txt");
const pos = data.match(/\d+/g).map((x) => parseInt(x));
pos[1] = 12;
pos[2] = 2;

// for (let i = 0; positions[i] !== 99 ; i += 4) {
//   if (positions[i] === 1) {
//     positions[positions[i + 3]] = positions[positions[i + 1]] +
//       positions[positions[i + 2]];
//   }
//   if (positions[i] === 2) {
//     positions[positions[i + 3]] = positions[positions[i + 1]] *
//       positions[positions[i + 2]];
//   }
// }

// console.log(positions)19690720
// ===========================================

const add = (a, b) => a + b;
const mul = (a, b) => a * b;

const performOperationBasedOnPosition = (positions, i) => {
  if (positions[i] === 1) {
    positions[positions[i + 3]] = add(
      positions[positions[i + 1]],
      positions[positions[i + 2]],
    );
    return performOperationBasedOnPosition(positions, i + 4);
  }
  if (positions[i] === 2) {
    positions[positions[i + 3]] = mul(
      positions[positions[i + 1]],
      positions[positions[i + 2]],
    );
    return performOperationBasedOnPosition(positions, i + 4);
  }
  return positions;
};

let result = [];

for (let i = 1; i < 99; i++) {
  for (let j = 1; j < 99; j++) {
    pos[1] = j;
    pos[2] = i;
    result = performOperationBasedOnPosition([...pos], 0);
    if (result[0] === 19690720) {
      console.log(100 * j + i
        , result);
      break;
    }
  }
}

// console.log(result);
// const noun = result[1];
// const verb = result[2];
// console.log( noun ,  verb);
// console.log(performOperationBasedOnPosition(pos, 0))
