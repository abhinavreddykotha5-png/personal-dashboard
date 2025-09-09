import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Category from './components/Category'
import { useDispatch } from 'react-redux'
import { addCategory, toggleCategory } from './dashboardSlice'

function App() {
  const categories = useSelector(s => s.dashboard.categories)
  const dispatch = useDispatch()
  const [catName, setCatName] = useState("")
  const [search, setSearch] = useState("")

  function handleAddCategory() {
    if (catName.trim() !== "") {
      dispatch(addCategory(catName))
      setCatName("")
    }
  }

  return (
    <div className="app">
      <header>
        <h1> Personal Dashboard</h1>
      </header>

      <div className="top">
        <input
          type="text"
          placeholder="Search widgets..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div>
          <input
            type="text"
            placeholder="New category"
            value={catName}
            onChange={e => setCatName(e.target.value)}
          />
          <button onClick={handleAddCategory}>Add Category</button>
        </div>
      </div>

      <div className="categories">
        <div className="cat-toggle">
          <h3>Show/Hide Categories</h3>
          {categories.map(c => (
            <label key={c.id}>
              <input
                type="checkbox"
                checked={c.visible}
                onChange={() => dispatch(toggleCategory(c.id))}
              />
              {c.name}
            </label>
          ))}
        </div>

        <div className="cat-list">
          {categories.filter(c => c.visible).map(c => (
            <Category key={c.id} category={c} search={search} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
