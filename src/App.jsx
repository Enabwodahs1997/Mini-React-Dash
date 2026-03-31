import React, { useState } from 'react'
import SearchBar from './components/SearchBar'
import { ItemFilter } from './components/ItemFilter'
import './App.css'
import { Objects } from './components/Objects'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterProperty, setFilterProperty] = useState('name')
  const [filterTerm, setFilterTerm] = useState('')

  return (
    <>
      <div className="App">
        <div className="content">
          <h1>People Dashboard</h1>
          <p className="subtitle">Search broadly, then narrow results by a specific field.</p>
          <div className="controls">
            <SearchBar searchTerm={searchTerm} onSearchTermChange={setSearchTerm} />
            <ItemFilter
              filterProperty={filterProperty}
              onFilterPropertyChange={setFilterProperty}
              filterTerm={filterTerm}
              onFilterTermChange={setFilterTerm}
            />
          </div>
          <Objects searchTerm={searchTerm} filterProperty={filterProperty} filterTerm={filterTerm} />
        </div>
      </div>
    </>
  )
}

export default App
