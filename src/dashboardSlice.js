import { createSlice, nanoid } from '@reduxjs/toolkit'

let saved = localStorage.getItem("personal_dashboard")
let initial = saved ? JSON.parse(saved) : {
  categories: [
    {
      id: 'cat1',
      name: 'Tasks',
      visible: true,
      widgets: [
        { id: 'w1', name: 'Work', text: 'Finish project report' },
        { id: 'w2', name: 'Home', text: 'Clean the kitchen' }
      ]
    },
    {
      id: 'cat2',
      name: 'Notes',
      visible: true,
      widgets: [
        { id: 'w3', name: 'Ideas', text: 'Start a blog on coding' },
        { id: 'w4', name: 'Shopping', text: 'Buy groceries tomorrow' }
      ]
    },
    {
      id: 'cat3',
      name: 'Reminders',
      visible: true,
      widgets: [
        { id: 'w5', name: 'Doctor', text: 'Appointment on Friday' }
      ]
    }
  ]
}

const slice = createSlice({
  name: 'dashboard',
  initialState: initial,
  reducers: {
    addCategory(state, action) {
      state.categories.push({
        id: nanoid(),
        name: action.payload,
        visible: true,
        widgets: []
      })
    },
    toggleCategory(state, action) {
      let cat = state.categories.find(c => c.id === action.payload)
      if (cat) cat.visible = !cat.visible
    },
    addWidget(state, action) {
      let { categoryId, name, text } = action.payload
      let cat = state.categories.find(c => c.id === categoryId)
      if (cat) {
        cat.widgets.push({ id: nanoid(), name, text })
      }
    },
    removeWidget(state, action) {
      let { categoryId, widgetId } = action.payload
      let cat = state.categories.find(c => c.id === categoryId)
      if (cat) {
        cat.widgets = cat.widgets.filter(w => w.id !== widgetId)
      }
    }
  }
})

export const { addCategory, toggleCategory, addWidget, removeWidget } = slice.actions
export default slice.reducer
