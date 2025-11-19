import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	product: [],
	favorite: JSON.parse(localStorage.getItem('favorite')) || [],
	result: [],
}

export const domikSlice = createSlice({
	name: 'DOMIK',
	initialState,
	reducers: {
		getProduct(state, action) {
			state.product = action.payload
		},
		getFavorite(state, action) {
			const item = action.payload
			const exists = state.favorite.find((el) => el._id === item._id)

			if (exists) {
				state.favorite = state.favorite.filter((el) => el._id !== item._id)
			} else {
				state.favorite.push(item)
			}

			localStorage.setItem('favorite', JSON.stringify(state.favorite))
		},
		setSearching(state, action) {
			state.result = action.payload
		},
	},
})

export const { getProduct, getFavorite, setSearching } = domikSlice.actions
export default domikSlice.reducer
