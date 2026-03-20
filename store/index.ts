import { configureStore, combineReducers } from '@reduxjs/toolkit'

const rootReducer = combineReducers({
  // slices will be added here as features grow
  _init: (state: boolean = true) => state,
})

export const store = configureStore({
  reducer: rootReducer,
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
