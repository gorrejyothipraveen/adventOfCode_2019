let count = 0;

const isDoubleTimeRepeated = (input) => {
  const countOf = (target) => {
    return [...input].filter((x) => +x === target).length;
  };

  const repeatedElements = input.match(/(\d)\1/g);
  if (!repeatedElements) {
    return false;
  }

  const elements = repeatedElements.map((x) => +x[0]);
  const freq = elements.map(countOf);
  return freq.includes(2);
};

const areElementsLessThanPrevious = (input, currentValueIndex) => {
  if (currentValueIndex >= input.length) {
    return true;
  }
  if (input[currentValueIndex - 1] > input[currentValueIndex]) {
    return false;
  }
  return areElementsLessThanPrevious(input, currentValueIndex + 1);
};


for (let i = 172851; i <= 675869; i++) {
  const input = "" + i;
  if (isDoubleTimeRepeated(input)) {
    const listOfNumbers = [...input].map(x => parseInt(x))
    if (areElementsLessThanPrevious(listOfNumbers, 1)) {
      count++;
    }
  }
}

console.log(count);

// 245318-7685747
//172851-675869.
