import { configureStore } from '@reduxjs/toolkit'
import domikSlice from './mainDomikSlice'
import userDataSlice from './fireUserSlice'

export const store = configureStore({
	reducer: {
		domikReducer: domikSlice,
		userReducer: userDataSlice,
	},
})
