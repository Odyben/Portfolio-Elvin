import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

// Used once at build time to write the page's markup into dist/index.html (see scripts/prerender.mjs)
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  )
}
