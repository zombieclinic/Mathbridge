import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)

if (location.hostname === '127.0.0.1') {
    new EventSource('/esbuild').addEventListener('change', () => {
        location.reload();
    });
}