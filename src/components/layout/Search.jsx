import React from 'react'
import { useSelector } from 'react-redux'
import ProductCard from '../ui/productCard/ProductCard'
import '../layout/header/Search.scss'
const Search = () => {
	const result = useSelector((s) => s.domikReducer.result)
	console.log(result)

	return (
		<div id='search'>
			<div className='container'>
				<div className='search'>
					{result.map((el) => (
						<ProductCard el={el} key={el.id} />
					))}
				</div>
			</div>
		</div>
	)
}

export default Search
