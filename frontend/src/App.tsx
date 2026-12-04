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
      <h1>¡Hola Mundo!</h1>
      <h2>Entorno de desarrollo</h2>
      <p>Estado: {status}</p>
    </main>
  )
}

export default App
