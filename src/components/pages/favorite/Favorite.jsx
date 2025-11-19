import React from 'react'
import './Favorite.scss'
import ProductCard from '../../ui/productCard/ProductCard'
import { useSelector } from 'react-redux'

const Favorite = () => {
	const { favorite } = useSelector((s) => s.domikReducer)
	console.log(favorite)

	return (
		<div id='favorite'>
			<div className='container'>
				<h1>Избранное</h1>
				<div className='favorite'>
					{favorite.map((el) => (
						<ProductCard el={el} key={el._id} />
					))}
				</div>
			</div>
		</div>
	)
}

export default Favorite
