function add(a) {
  let total = a ?? 0;

  return function next(b) {
    if (b === undefined) return total;

    total += b;
    return next;
  };
}

console.log(add(1)(2)(3)(10)());
