// Currying is a technique where a function with multiple arguments is transformed into a
// sequence of functions, each taking one argument at a time

const argument = 3;

const curriedSum = (...args) => {
  if (args.length === argument) {
    return args.reduce((initial, current) => initial + current, 0);
  } else {
    const recursive = (...arg2) => {
      args = args.concat(arg2);
      if (args.length === argument) {
        return args.reduce((initial, current) => initial + current, 0);
      } else {
        return recursive;
      }
    };
    return recursive;
  }
};

console.log(curriedSum(1)(2)(3));
