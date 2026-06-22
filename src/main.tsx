
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom"
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)

const bootLoader = document.getElementById('app-boot-loader');

if (bootLoader) {
  bootLoader.style.opacity = '0';
  bootLoader.style.transition = 'opacity 180ms ease';

  window.setTimeout(() => {
    bootLoader.remove();
  }, 180);
}
