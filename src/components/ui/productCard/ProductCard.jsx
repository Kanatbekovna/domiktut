import React from 'react'
import './ProductCard.scss'
import {
	FaBed,
	FaTableTennis,
	FaSpa,
	FaSwimmingPool,
	FaUser,
	FaHeart,
} from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { getFavorite } from '../../../toolkit/mainDomikSlice'
import { CiHeart } from 'react-icons/ci'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const ProductCard = ({ el }) => {
	const dispatch = useDispatch()
	const { favorite } = useSelector((s) => s.domikReducer)
	const { user } = useSelector((s) => s.userReducer)
	const chek = favorite.some((item) => item._id === el._id)
	const toFavorite = (item) => {
		dispatch(getFavorite(item))
	}
	return (
		<div className='card'>
			<div className='card__image'>
				<img src={el.image} alt='Домик' />
				<div className='card__capacity'>
					<FaUser /> до {el.people}
				</div>
				{user ? (
					<button className='card__like' onClick={() => toFavorite(el)}>
						<span>{!chek ? <CiHeart /> : <FaHeart />}</span>
					</button>
				) : (
					<Link to={'/auth'}>
						<h3>Авторизуйтесь!</h3>
					</Link>
				)}
			</div>

			<div className='card__content'>
				<h2 className='card__title'>{el.title}</h2>

				<ul className='card__features'>
					<li>
						<FaBed /> 5 спальных мест
					</li>
					<li>
						<FaTableTennis /> Настольный теннис
					</li>
					<li>
						<FaSpa /> Баня
					</li>
					<li>
						<FaSwimmingPool /> Бассейн
					</li>
				</ul>

				<div className='card__footer'>
					<span className='card__price'>
						от <strong>{el.price}₽</strong> / сутки
					</span>
					<a href='#' className='card__link'>
						Подробнее
					</a>
				</div>
			</div>
		</div>
	)
}

export default ProductCard
