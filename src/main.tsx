import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import 'antd/dist/reset.css'
import './styles.scss'

if (import.meta.env.DEV) {
  // Start MSW for local dev
  void import('./mocks/browser').then(({ worker }) => worker.start())
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
