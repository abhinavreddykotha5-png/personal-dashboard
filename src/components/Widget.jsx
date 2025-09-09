import React from 'react'
import { useDispatch } from 'react-redux'
import { removeWidget } from '../dashboardSlice'

function Widget({ widget, categoryId }) {
  const dispatch = useDispatch()
  return (
    <div className="widget">
      <b>{widget.name}</b>
      <p>{widget.text}</p>
      <button onClick={() => dispatch(removeWidget({ categoryId, widgetId: widget.id }))}>
        Remove
      </button>
    </div>
  )
}

export default Widget
