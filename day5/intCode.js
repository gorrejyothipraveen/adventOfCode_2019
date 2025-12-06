const instructions = Deno.readTextFileSync("./instructions.txt");
// const instructions = '1002,4,3,4,33'
const listOfInstructions = instructions.split(",").map((x) => parseInt(x));

const positionMode = (positions, index) => {
  return positions[positions[index]];
};

const immediateMode = (positions, index) => {
  return positions[index];
};

const intCode = {
  1: immediateMode,
  0: positionMode,
};

const add = (a, b) => a + b;
const mul = (a, b) => a * b;

const operation = {
  1 : add,
  2 : mul
}


const mathOperation = (action, positions, index) => {
    const doc = ("" + positions[index]).padStart(4, "0");
    const value1 = intCode[doc[0]](positions, index + 2);
    const value2 = intCode[doc[1]](positions, index + 1);
    positions[positions[index + 3]] = operation[action](value1, value2);
}

const inputOutputOperation = (operation, positions, i) => {
  if (operation === "3") {
    positions[positions[i + 1]] = 1;
    return;
  }

  const doc = ("" + positions[i]).padStart(3, "0");
  const value = intCode[doc[0]](positions, i + 1);
  console.log(value);
  return;
};


const inputAndOutputFlags = ["3", "4"];
const addMulFlags = ["1", "2"];

const performOperationBasedOnPosition = (positions, i) => {
  const operation = ("" + positions[i]).padStart(4, "0").slice(3);
  if (inputAndOutputFlags.includes(operation)) {
    inputOutputOperation(operation, positions, i);
    return performOperationBasedOnPosition(positions, i + 2);
  }
  if(addMulFlags.includes(operation)) {
    mathOperation(operation, positions, i);
    return performOperationBasedOnPosition(positions, i + 4)
  }
  
  return positions;
};

const result = performOperationBasedOnPosition(listOfInstructions, 0);
// console.log(result);
