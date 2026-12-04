import { useEffect, useState } from 'react'

function App() {
  const [status, setStatus] = useState('consultando…')

  useEffect(() => {
    fetch('/api/health')
      .then((response) => response.json())
      .then((data) => setStatus(`backend ${data.status}, base de datos ${data.database}`))
      .catch(() => setStatus('no se pudo contactar al backend'))
  }, [])

  return (
    <main>
      <h1>Entorno de desarrollo</h1>
      <p>Estado: {status}</p>
    </main>
  )
}

export default App
