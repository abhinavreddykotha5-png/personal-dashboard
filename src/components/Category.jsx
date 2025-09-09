import React, { useState } from 'react'
import Widget from './Widget'
import { useDispatch } from 'react-redux'
import { addWidget } from '../dashboardSlice'

function Category({ category, search }) {
  const [wName, setWName] = useState("")
  const [wText, setWText] = useState("")
  const dispatch = useDispatch()

  function handleAddWidget() {
    if (wName.trim() !== "") {
      dispatch(addWidget({ categoryId: category.id, name: wName, text: wText }))
      setWName("")
      setWText("")
    }
  }

  let widgets = category.widgets.filter(w =>
    (w.name + " " + w.text).toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="category">
      <h2>{category.name}</h2>

      <div className="add-widget">
        <input
          placeholder="Widget name"
          value={wName}
          onChange={e => setWName(e.target.value)}
        />
        <input
          placeholder="Widget text"
          value={wText}
          onChange={e => setWText(e.target.value)}
        />
        <button onClick={handleAddWidget}>Add Widget</button>
      </div>

      <div className="widgets">
        {widgets.map(w => (
          <Widget key={w.id} widget={w} categoryId={category.id} />
        ))}
      </div>
    </div>
  )
}

export default Category
