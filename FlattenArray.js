const arr = [1, 2, [3, [4, 5], 6], 7];

function FlatArr(input, result=[]) {
  for (let i = 0; i < input.length; i++) {
    if (Array.isArray(input[i])) {
      FlatArr(input[i], result);
    } else {
      result.push(input[i]);
    }
  }
  return result;
}

console.log(FlatArr(arr, []));
