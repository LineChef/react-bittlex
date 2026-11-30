import './Nav.less'
import { useState, useEffect } from 'react'
import { loadManifest } from '../../docs/bundle.ts'
import type { Manifest } from '../../docs/types.ts'
import NavItem from '../navitem/NavItem.tsx'

// get the Nav data and render the Nav
function Nav() {
  const [ error, setError ] = useState<Error | null>( null )
  const [ manifest, setManifest ] = useState<Manifest | null>( null )
  const [ isCollapsed, setIsCollapsed ] = useState<boolean>(false)

  // closes the nav after a link is tapped, but only on phones
  // passed down to every NavItem as a prop, because isCollapsed lives here in Nav
  function fixMobileNavLinks() {
    const isMobile = window.matchMedia('(max-width: 767px)');
    if (isMobile.matches) {
      // a tap on a link should close the nav
      setIsCollapsed(true)
    }
  }

  useEffect(() => {
    // load the manifest
    loadManifest().then(setManifest).catch((e) => {
      if (e instanceof Error) {
        setError(e)
        console.log('an error occured:' + e)
      } else {
        setError(new Error(String(e)))
      }
     })
  }, [])

  // console.log(manifest)

  if (error) {
    return <p>{error.message}</p>
  }

  if (manifest === null) {
    return <p>loading...</p>
  }

  // console.log('Navigation')
  // console.log(manifest.nav)

  return (
    /* toggle the 'closed' class */
    <nav className={`Nav ${isCollapsed ? 'closed' : ''}`} aria-label="Primary Navigation">
      {/* onclick set isCollapsed to the opposite of it's last known value, toggles true/false */}
      <div className="Nav-header" onClick={() => setIsCollapsed(!isCollapsed)}>
         <h2 className="Nav-title">G2 BittleX</h2>
         <button
           type="button"
           className="Nav-toggle"
           aria-label="Toggle Navigation"
        >
          <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 18L20 18" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
            <path d="M4 12L20 12" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
             <path d="M4 6L20 6" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <ul className="Nav-list">
        {/* create an li for each Nav node */}
        {manifest.nav.map((node) => (
          <NavItem key={node.route} node={node} fixMobileNavLinks={fixMobileNavLinks} />
        ))}
      </ul>
    </nav>
  )}

  export default Nav