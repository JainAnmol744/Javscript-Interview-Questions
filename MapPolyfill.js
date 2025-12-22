Array.prototype.myMap = function (callback) {
  const output = [];

  for (let i = 0; i < this.length; i++) {
    output.push(callback(this[i]));
  }
  return output;
};

const arr = [1, 2, 3, 4, 5];

console.log(arr.myMap((x) => x * x));
