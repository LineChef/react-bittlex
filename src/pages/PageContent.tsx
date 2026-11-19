import { useState, useEffect } from 'react'
import { loadPage, BUNDLE } from '../docs/bundle.ts'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import type { Components } from 'react-markdown'
import { Link, useLocation } from 'react-router'
import './PageContent.less'

// the route passed down from Page
export interface PageContentProps {
    route: string
}

// fix for links: links in the markdown use /docs/... urls
// /docs/ doesn't exist in this site so we look for urls that start
// with either /docs or /docs/_assets and then rewrite
// them to work on this site
const pageLinkPrefix = '/docs'
const fileLinkPrefix = '/docs/_assets'
// decides which element to draw:
// the a key is a function that receives an href and children
const components: Components = { // the object
  // if there is no href we just render a plain <a> tag w no href
  a: ({ href, children }) => { // the key `a`, and its arrow function
    if (!href) {
        return <a>{children}</a>
    }
    // if the href starts with the fileLinkPrefix
    // rewrite the url (remove the prefix and replace it with ${BUNDLE}/assets)
    if (href.startsWith(fileLinkPrefix)) {
        const fileUrl = `${BUNDLE}/assets${href.slice(fileLinkPrefix.length)}`
        return <a target="_blank" rel="noopener noreferrer" href={fileUrl}>{children}</a>
    }
    // if it starts with a pageLinkPrefix
    // remove the /docs prefix
    // and render a router <Link>
    // || '/' handles the use case where the link was /docs
    if (href.startsWith(pageLinkPrefix)) {
        const pageUrl = href.slice(pageLinkPrefix.length) || '/'
        return <Link to={pageUrl}>{children}</Link>
    }

    // anything else (external links or anchors)
    // will return a standard link
    return <a href={href}>{children}</a>
  },
}

// fetch and render the PageContent
function PageContent({ route }: PageContentProps) {
  // content holds the page's markdown text
  // when content = null, show the loading text
  // when the fetch is finished, setContent(text) fills it in and the page is rendered
  // the scroll effect waits for content to stop being null
  const [ content, setContent ] = useState<string | null>(null)
  const [ error, setError ] = useState<Error | null>(null)
  // useLocation() returns an object describing the current URL
  // { hash } destructures the object to pull out only the hash property
  // when the url changes, the router re-renders the component and the hash is updated
  const { hash } = useLocation()

  // fetch the page content
  useEffect(() => {
    // the cleanup function sets this value to true when the route changes
    // prevents a slow response from an old page from overwriting a newer one.
    let ignore = false
    // fetch the page data and when the promise succeeds, run this function
    // (text, is the markdown string)
    // setContent(text) stores the markdown in state, when react re-renders
    // content is no longer null and the page renders.
    loadPage(route).then((text) => {if(!ignore){setContent(text)}}).catch((e) => {
        if (!ignore) {
            // checks if the thrown value is a real Error
            if (e instanceof Error) {
                setError(e)
                console.log('an error occured:' + e)
            } else {
                setError(new Error(String(e)))
            }
        }
    })
    /* set ignore = true when the route changes */
    return () => { ignore = true }
  }, [route]) // [route] re-runs it only when the route changes

  // Scroll Effect:
  useEffect(() => {
    // early return if there is no hash or content is null
    // !hash = nothing to scroll, content === null means the content hasn't loaded yet.
    // the scroll effect needs to wait until after the content has rendered.
    if (!hash || content === null) return
    // get the element's id and scroll it into view
    document.getElementById(hash.slice(1))?.scrollIntoView()
    // the effect runs if hash or content change
  }, [hash, content])

  if (error) {
    return <p>{error.message}</p>
  }

  // show loading before the content has been loaded
  if (content === null) {
    return <p>loading...</p>
  }

  return (
    <div className="Page-content">
        {/*
        *** COMPONENTS ***
        components is a prop name that ReactMarkdown accepts
        passing in our const components from above tells ReactMarkdown
        when you draw one of the components I listed, (in this case any <a> tag)
        use my function instead of the default
        *** REMARKGFM ***
        adds tables and task lists
        *** REHYPESLUG ***
        adds ids to headings so anchor links work
        {content} is the markdown string
        */}
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={components}  >
            {content}
        </ReactMarkdown>
    </div>
  )}

  export default PageContent