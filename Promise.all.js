const DummyAPI = (time) => {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res(time);
    }, time);
  });
};

const TaskArray = [DummyAPI(1000), DummyAPI(2000), DummyAPI(3000), 4];

const PromiseAllPolyfill = (inputArr) => {
  return new Promise((resolve, reject) => {
    const output = [];
    let count = 0;

    if (inputArr.length === 0) {
      resolve([]);
      return;
    }

    inputArr.forEach((item, index) => {
      Promise.resolve(item) // handles non-promises
        .then((res) => {
          output[index] = res;
          count++;

          if (count === inputArr.length) {
            resolve(output);
          }
        })
        .catch(reject); // reject immediately
    });
  });
};

PromiseAllPolyfill(TaskArray)
  .then((res) => console.log(res))
  .catch((err) => console.log(err));
