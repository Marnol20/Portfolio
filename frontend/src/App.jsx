import React, { useEffect, useState } from 'react';
import Home from './pages/Home';

const apiBaseUrl = process.env.REACT_APP_API_URL || '';

export default function App(){
  const [backendStatus, setBackendStatus] = useState('Checking backend...');

  useEffect(() => {
    fetch(`${apiBaseUrl}/api/health`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Health check failed');
        }
        return res.json();
      })
      .then((data) => setBackendStatus(data.message))
      .catch(() => setBackendStatus('Backend is unavailable'));
  }, []);

  return (
    <div>
      <div style={{textAlign:'right', padding:8, background:'#fafafa', borderBottom:'1px solid #eee'}}>
        <small>Backend: {backendStatus}</small>
      </div>
      <Home />
    </div>
  );
}
