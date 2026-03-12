function hasCycle(obj, seen = new WeakSet()) {
  if (obj === null || typeof obj !== "object") {
    return false;
  }

  if (seen.has(obj)) {
    return true; // cycle found
  }

  seen.add(obj);
  console.log(seen)

  for (let key in obj) {
    if (hasCycle(obj[key], seen)) {
      return true;
    }
  }

  return false;
}

const obj = { a: 1 };
obj.self = obj;



console.log(hasCycle(obj));