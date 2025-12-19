async function retry(fn, retries = 3, delay = 1000) {
  try {
    return await fn()
  } catch (err) {
    if (retries === 0) throw err

    await new Promise(res => setTimeout(res, delay))
    return retry(fn, retries - 1, delay)
  }
}



const fetchData = () => fetch('https://jsonplaceholder.typicode/todos').then(res => {
  if (!res.ok) throw new Error('Failed')
  return res.json()
})

retry(fetchData, 3, 1000)
  .then(data => console.log(data))
  .catch(err => console.error('All retries failed'))
