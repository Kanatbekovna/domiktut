import React from 'react'
import './PopularProduct.scss'
// import productImg from "../../../../assets/images/product.png";
import ProductCard from '../../../ui/productCard/ProductCard'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { getProduct } from '../../../../toolkit/mainDomikSlice'
import { useSelector } from 'react-redux'

const PopularProduct = () => {
	const dispatch = useDispatch()
	const { product } = useSelector((s) => s.domikReducer)

	async function getAllProduct() {
		let res = await axios.get(
			`https://api-crud.elcho.dev/api/v1/c33a4-8dcc2-7e00b/cottage`
		)
		let { data } = res.data
		dispatch(getProduct(data))
		
	}

	useEffect(() => {
		getAllProduct()
	}, [])
	return (
		<div id='popular'>
			<div className='container'>
				<h1>Популярное в каталоге</h1>
				<div className='popular'>
					{product.map((el) => (
						<ProductCard el={el} key={el._id} />
					))}
				</div>
			</div>
		</div>
	)
}

export default PopularProduct
