function DeepCopy(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  const copy = Array.isArray(obj) ? [] : {};

  for (let key in obj) {
    copy[key] = DeepCopy(obj[key]);
  }

  return copy;
}

const obj = { a: 1, b: { c: 2 } };

const newobj = DeepCopy(obj);

newobj.b.c = 56;
console.log(obj);
