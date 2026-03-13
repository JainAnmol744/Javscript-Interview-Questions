//Map Polyfill

Array.prototype.myMap = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i]));
  }
  return result;
};

const arr = [1, 2, 3, 4];
const mappedArr = arr.myMap((x) => x * 2);
console.log(mappedArr);

//Filter Polyfill

Array.prototype.myFilter = function (callback) {
  let result = [];

  for (let i = 0; i < this.length; i++) {
    if (callback(this[i])) result.push(this[i]);
  }

  return result;
};

const ar = [1, 2, 3, 4, 5, 6];

const filterarr = ar.myFilter((x) => x % 2 == 0);
console.log(filterarr);

//FindIndex Polyfill

Array.prototype.myFindIndex = function (num) {
  let ans = -1;
  for (let i = 0; i < this.length; i++) {
    if (this[i] == num) {
      ans = i;
      break;
    }
  }
  return ans;
};

console.log(ar.myFindIndex(10));

//Promise.allsettled

Promise.allSettled = function (promises) {
  return new Promise((resolve) => {
    const results = [];
    let completed = 0;

    if (promises.length === 0) {
      resolve([]);
      return;
    }

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          results[index] = {
            status: "fulfilled",
            value: value,
          };
        })
        .catch((reason) => {
          results[index] = {
            status: "rejected",
            reason: reason,
          };
        })
        .finally(() => {
          completed++;

          if (completed === promises.length) {
            resolve(results);
          }
        });
    });
  });
};
