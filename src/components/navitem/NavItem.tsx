import './NavItem.less'
import { useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import type { NavNode } from '../../docs/types.ts'

export interface NavItemProps {
    node: NavNode // a single NavNode
    fixMobileNavLinks: () => void // function from Nav that closes the nav on phones
}

// check if this node, or any descendant is the current page (recursive helper)
function isInside(node: NavNode, pathname: string): boolean {
    // return a boolean value (is this node the current page)
    // if pathname === node.route: return true
    // .some() checks if any child node in the array the current page? if yes, return true.
    // if node.children == undefined, return false.
    // stops if it finds a match or a node with no children
    // this supplies the starting value for "isOpen"
    return pathname === `/${node.route}` || (node.children?.some( (child) => isInside(child, pathname )) ?? false)
}

// render one nav row and recursively, its children
// fixMobileNavLinks comes from Nav through props, and is passed down again to each child
function NavItem({ node, fixMobileNavLinks }: NavItemProps) {
  const location = useLocation()
  // check if the node contains children
  const hasChildren = node.children && node.children.length > 0
  // check if the nav is open
  const [ isOpen, setIsOpen ] = useState<boolean>(isInside(node, location.pathname))

  return (
    /* render the base class name, if isOpen = true, append the "open" class */
    <li className={`Nav-list-item ${isOpen ? 'open' : ''}`}>
        {/* onClick, if the node has children to show toggle isOpen to the opposite of its current value */}
        <div className={`Nav-section ${isOpen ? 'open' : ''}`} onClick={() => {if(hasChildren) {setIsOpen(!isOpen)}}}>
            {/* a folder node is only a heading for the pages under it. it has no page of its own */}
            { node.folder ?  (
                // render a span that can be used to open the section, but doesn't open a page
                 <span className="Nav-list-item-link" >{node.title}</span>
              ) : (
                // otherwise render a link
                // NavLink is react-router's link.
                // it changes the url without reloading the page
                // knows if its "to" matches the current URL and sets the isActive value
                // end={true} says, only match the exact path. otherwise a link's parent would also count as a match (/guides vs /guide/attachments) for example
                 <NavLink className={({ isActive }) => `Nav-list-item-link ${isActive ? 'Nav-list-item-link-active' : ''}`} to={`/${node.route}`} end={true} onClick={fixMobileNavLinks}>{node.title}</NavLink>
              )
            }

            {/* if the node has children, add a menu toggle */}
            {hasChildren && (
                /* the button's click event bubbles up to the one assigned to its parent */
                <button className="Nav-list-item-toggle" type="button" aria-label="Toggle Item Navigation">
                    <svg className="chevron-down" width="24px" height="24px" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                </button>
            )}
        </div>
        {/* if the node hasChildren and isOpen, show the child nodes */}
        {hasChildren && isOpen && (
            <ul className="Nav-list-item-children">
                {/* for each child, render a NavItem */}
                {node.children?.map((child) => (
                    /* key={child.route} gives react a unique id per item */
                    /* pass fixMobileNavLinks function down so each NavItem's link can call it */
                    <NavItem key={child.route} node={child} fixMobileNavLinks={fixMobileNavLinks} />
                ))}
            </ul>
        )}

    </li>
  )}

  export default NavItem