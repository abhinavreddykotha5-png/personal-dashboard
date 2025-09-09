import { configureStore } from '@reduxjs/toolkit'
import dashboardReducer from './dashboardSlice'

const store = configureStore({
  reducer: {
    dashboard: dashboardReducer
  }
})

// Save state to localStorage
store.subscribe(() => {
  localStorage.setItem("personal_dashboard", JSON.stringify(store.getState().dashboard))
})

export default store
