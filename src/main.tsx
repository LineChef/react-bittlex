import './styles/global.less'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
/* BroserRouter reads the url, keeps track of current location, path, hash, query string.  */
/* changes the url without relaoding the page using History API */
import { BrowserRouter } from 'react-router'


// import { loadManifest } from './docs/bundle.ts'
// import { loadPage } from './docs/bundle.ts'
// console.log("Vite Docs Bundle Url = " + import.meta.env.VITE_DOCS_BUNDLE_URL)
// loadManifest().then(console.log)
// console.log('loadPage results = ')
// loadPage('').then(console.log)

const rootElement = document.getElementById('root')

// throw an error if the root element is not defined
if (rootElement === null) {
  throw new Error('root element is not defined')
}

createRoot(rootElement).render(
  <StrictMode>
    {/* Base_URL is defined in the vite.confir */}
    {/* basename is a prop that BrowserRouter accepts */}
    {/* it's the url prefix the browser should ignore "/react-bittlex/" */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
)
