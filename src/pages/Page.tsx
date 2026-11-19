import { useParams } from 'react-router' // reads values captured from the URL
import PageContent from './PageContent.tsx'

// read the URL and pass the route down
function Page() {
    const params= useParams()
    // ? '' supplies the empty route for the home page
    const route = params['*'] ?? ''
    // console.log('route = ' + route)

    return (
        // key={route} makes react throw away the old PageContent
        // and create a fresh one which resets its state
        // this is what stops the previous page's content
        // from showing while the next one loads
        <PageContent route={route} key={route} />
    )}

export default Page