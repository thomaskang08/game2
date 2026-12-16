import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { track } from './analytics'
import { useSceneStore } from './store/useSceneStore'

// A saved game opens straight on the chart; a new one starts at the intro's
// "Click to Continue".
if (useSceneStore.getState().stage === 'game') {
  track('game_started', { returning: true });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
