let count  = 0;

for(let i = 172851; i <= 675869; i++) {
if((i + '').match(/(\d)\1/)) {
  let state = true;
  [...(i + '')].reduce((current, ele) => {
    if( ele < current ) {
      state = false;
    }
    return ele;
  })
  if(state) {
    console.log(i);
    count++;
  }
}
}

console.log(count);
//172851-675869.