import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import ContentCreator from './pages/ContentCreator'
import ContentTransformer from './pages/ContentTransformer'
import TaggingDiscovery from './pages/TaggingDiscovery'
import Personalization from './pages/Personalization'
import Scheduler from './pages/Scheduler'
import Analytics from './pages/Analytics'
import './index.css'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="create" element={<ContentCreator />} />
                    <Route path="transform" element={<ContentTransformer />} />
                    <Route path="discovery" element={<TaggingDiscovery />} />
                    <Route path="personalization" element={<Personalization />} />
                    <Route path="schedule" element={<Scheduler />} />
                    <Route path="analytics" element={<Analytics />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
