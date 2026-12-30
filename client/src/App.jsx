import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => {
        if (!response.ok) throw new Error('API error')
        setApiStatus('API Connected')
      })
      .catch(() => setApiStatus('API Disconnected'))
  }, [])

  return (
    <div>
      <nav>
        <h2>ShopEase</h2>
        <div>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/cart">Cart</a>
        </div>
        <span className={apiStatus === 'API Connected' ? 'api-status' : 'api-status offline'}>
          {apiStatus}
        </span>
      </nav>

      <main>
        <h1>Welcome to ShopEase Electronics!</h1>
        <p>Shop mobiles, laptops, headphones and more.</p>
      </main>
    </div>
  )
}

export default App