const obj = { a: 1, b: { c: 2, d: 5, e: null } };

function flattenObject(obj, parent = "", result = {}) {
  for (const [key, val] of Object.entries(obj)) {
    const newKey = parent ? `${parent}.${key}` : key;

    if (val !== null && typeof val === "object" && !Array.isArray(val)) {
      flattenObject(val, newKey, result); // pass same result object
    } else {
      result[newKey] = val;
    }
  }

  return result;
}

const flatObj = flattenObject(obj);
console.log(flatObj);