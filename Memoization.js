const memoize = (fn) => {
  const cache = {};
  return (...args) => {
    args.sort((a, b) => a - b);
    const argString = JSON.stringify(args);
    if (argString in cache) {
      console.log("Fetching from Cache");
      return cache[argString];
    } else {
      console.log("Computing the calculation");
      const result = fn.apply(this, args);
      cache[argString] = result;
      return result;
    }
  };
};

const addfun = (a, b, c) => a + b + c;
const add = memoize(addfun);

console.log(add(1, 3, 2));
console.log(add(1, 2, 3));
