const fetchMock = (url, shouldFail) => {
  console.log('Making network request for url:', url)

  return new Promise((res, rej) => {
    setTimeout(() => {
      const timeStamp = new Date()

      return shouldFail
        ? rej(`Request Failed ${timeStamp}`)
        : res(`Sample Data ${timeStamp}`)
    }, 1000)
  })
}

function createSmartAPIFetch(ttl = 5000) {
  const cache = new Map();      // stores resolved data
  const inFlight = new Map();   // stores pending promises

  async function fetchWithCache(url, shouldFail = false) {
    const now = Date.now();

    // 1️⃣ Check cached response
    if (cache.has(url)) {
      const { data, expiry } = cache.get(url);

      if (now < expiry) {
        console.log("Returning cached response");
        return Promise.resolve(data);
      }

      cache.delete(url);
    }

    // 2️⃣ Check if request already in progress
    if (inFlight.has(url)) {
      console.log("Returning existing in-flight promise");
      return inFlight.get(url);
    }

    // 3️⃣ Make new network request
    const promise = fetchMock(url, shouldFail)
      .then((data) => {
        cache.set(url, {
          data,
          expiry: now + ttl
        });

        inFlight.delete(url);
        return data;
      })
      .catch((err) => {
        inFlight.delete(url);
        throw err;
      });

    inFlight.set(url, promise);

    return promise;
  }

  return { fetchWithCache };
}


const smartAPIFetch = createSmartAPIFetch(5000);

// First request
smartAPIFetch.fetchWithCache('https://api.example.com/data')
  .then(data => console.log('Data:', data))

// Second request (duplicate)
smartAPIFetch.fetchWithCache('https://api.example.com/data')
  .then(data => console.log('Data:', data))


// Making network request for url: https://api.example.com/data
// Returning existing in-flight promise
// Data: Sample Data <timestamp>
// Data: Sample Data <timestamp>