import { Routes, Route } from 'react-router'
import Nav from './components/nav/Nav.tsx'
import Page from './pages/Page.tsx'
import './App.less'

// renders Nav and Main inside the App wrapper
function App() {
    return (
        <div className="App">
            <Nav />
            <main className="App-content">
                {/* One catch-all route: every URL renders the Page template */}
                <Routes>
                    <Route path="*" element={<Page />} />
                </Routes>
            </main>
        </div>
    )
}

export default App