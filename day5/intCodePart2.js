// const instructions = Deno.readTextFileSync("./instructionsForPart2.txt");
const instructions =
  "3,21,1008,21,8,20,1005,20,22,107,8,21,20,1006,20,31,1106,0,36,98,0,0,1002,21,125,20,4,20,1105,1,46,104,999,1105,1,46,1101,1000,1,20,4,20,1105,1,46,98,99";
// const instructions = '3,12,6,12,15,1,13,14,13,4,13,99,-1,0,1,9';
// const instructions = '7,2,4,3,1,1,2,7,99'
const listOfInstructions = instructions.split(",").map((x) => parseInt(x));
//1 1 4 4 5 1 7 1 9 10 19 99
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
const isNonZero = (a) => a !== 0;
const isZero = (a) => a === 0;
const isLessThan = (a, b) => a < b;
const areEqual = (a, b) => a === b;

const operation = {
  1: add,
  2: mul,
  5: isNonZero,
  6: isZero,
  7: isLessThan,
  8: areEqual,
};

const addMulFlags = ["1", "2"];
const jumpFlags = ["5", "6"];
const conditionalFlags = ["7", "8"];

const globalOperation = (action, positions, index) => {
  const doc = ("" + positions[index]).padStart(4, "0");
  const value2 = intCode[doc[0]](positions, index + 2);
  const value1 = intCode[doc[1]](positions, index + 1);
  if (addMulFlags.includes(action)) {
    positions[positions[index + 3]] = operation[action](value1, value2);
  }

  if (conditionalFlags.includes(action)) {
    positions[positions[index + 3]] = operation[action](value1, value2) ? 1 : 0;
  }

  if (jumpFlags.includes(action)) {
    return operation[action](value1) ? value2 : index + 3;
  }
  return index + 4;
};

const inputOutputOperation = (action, positions, i) => {
  if (action === "3") {
    positions[positions[i + 1]] = 9;
    return;
  }
  const doc = ("" + positions[i]).padStart(3, "0");
  const value = intCode[doc[0]](positions, i + 1);
  console.log(value);
  return;
};


const inputAndOutputFlags = ["3", "4"];
const globalOperationFlags = ["1", "2", "5", "6", "7", "8"];

const runInstructions = (positions, i) => {
  const operation = ("" + positions[i]).padStart(4, "0").slice(3);
  if (inputAndOutputFlags.includes(operation)) {
    inputOutputOperation(operation, positions, i);
    return runInstructions(positions, i + 2);
  }
  if (globalOperationFlags.includes(operation)) {
    const index = globalOperation(operation, positions, i);
    return runInstructions(positions, index);
  }
  return positions;
};

const result = runInstructions(listOfInstructions, 0);
console.log(result);
