import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking backend...');

  useEffect(() => {
    fetch('/api/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Backend request failed');
        }
        return response.json();
      })
      .then((data) => setBackendStatus(data.message))
      .catch(() => setBackendStatus('Backend is unavailable'));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>React frontend</h1>
        <p>Backend status: {backendStatus}</p>
      </header>
    </div>
  );
}

export default App;
