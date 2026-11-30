const endpoint = (status) => {
  const url = new URL('api/index.php', document.baseURI)
  if (status) url.searchParams.set('status', status)
  return url
}

async function request(options, url = endpoint()) {
  const response = await fetch(url, options)
  const isJson = response.headers.get('content-type')?.includes('application/json')
  if (!isJson) throw new Error(`Falha HTTP ${response.status || 0}`)
  const data = await response.json()
  if (!response.ok) throw new Error(data.error?.message || `Falha HTTP ${response.status}`)
  return data
}

export function loadCatalog(status = '') {
  return request({ method: 'GET', headers: { Accept: 'application/json' } }, endpoint(status))
}

export function createReservation(payload, apiKey) {
  return request({
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-API-Key': apiKey },
    body: JSON.stringify(payload)
  })
}
