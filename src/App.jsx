import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import Review from './components/Review'
import Sync from './components/Sync'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <div className="app-body">
          <Sidebar />
          <Routes>
            <Route path="/" element={<MainContent />} />
            <Route path="/review" element={<Review />} />
            <Route path="/sync" element={<Sync />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App