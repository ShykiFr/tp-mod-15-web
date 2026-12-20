import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_URL, apiFetch } from '../lib/api';

interface HealthResponse {
  status: string;
  timestamp: string;
}

export function HomePage() {
  const [status, setStatus] = useState<string>('Memeriksa koneksi backend...');

  useEffect(() => {
    apiFetch<HealthResponse>('/health')
      .then((data) => setStatus(`Backend aktif (${data.status})`))
      .catch((err: Error) => setStatus(`Gagal terhubung: ${err.message}`));
  }, []);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 520, margin: '3rem auto', padding: '0 1rem' }}>
      <h1>Webpro Full-Stack App</h1>
      <p>API URL: <code>{API_URL}</code></p>
      <p>Status: <strong>{status}</strong></p>
      <p>
        <Link to="/login">Ke Halaman Login (/login)</Link>
      </p>
    </main>
  );
}
