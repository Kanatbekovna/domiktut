import React, { useState } from 'react'
import './Header.scss'
import logo from '../../../assets/images/logo.svg'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { CiHeart, CiUser } from 'react-icons/ci'
import { GoSearch } from 'react-icons/go'
import { MdOutlineAdminPanelSettings } from 'react-icons/md'
import { useSelector, useDispatch } from 'react-redux'
import AuthContext, { useAuth } from '../../../context/AuthContext'
import { setSearching } from '../../../toolkit/mainDomikSlice'

const Header = () => {
	const nav = useNavigate()
	const dispatch = useDispatch()
	const { user } = useSelector((s) => s.userReducer)
	const { product } = useSelector((s) => s.domikReducer)

	const { logOut } = useAuth(AuthContext)

	const [search, setSearch] = useState('')
	const [suggestions, setSuggestions] = useState([])
	function handleInputChange(e) {
		const value = e.target.value
		setSearch(value)
		const filtered = product.filter((el) =>
			el.title.toLowerCase().includes(value.toLowerCase())
		)
		dispatch(setSearching(filtered))
		setSuggestions(filtered.slice(0, 5))
	}

	return (
		<header id='header'>
			<div className='container'>
				<div className='header'>
					<div className='header--logo'>
						<img src={logo} alt='img' onClick={() => nav('/')} />
						<button>Каталог</button>
					</div>

					<div className='header--nav'>
						<NavLink to={'/'}>Частые вопросы</NavLink>
						<NavLink to={'/'}>Сотрудничество</NavLink>
					</div>

					<div className='header--contact' style={{ position: 'relative' }}>
						<a onClick={() => nav('/auth')}>
							<CiUser />
						</a>
						{user && (
							<>
								<a onClick={() => nav('/admin')}>
									<MdOutlineAdminPanelSettings />
								</a>
								<a onClick={() => nav('/favorite')}>
									<CiHeart />
								</a>
							</>
						)}

						<input
							type='text'
							placeholder='Search Pansionat'
							value={search}
							onChange={handleInputChange}
							onKeyDown={(e) => {
								if (e.key === 'Enter') {
									nav(`/search/${search}`)
									setSuggestions([])
								}
							}}
						/>

						<Link to={`/search/${search}`}>
							<button
								onClick={() => {
									setSuggestions([])
								}}
							>
								<GoSearch />
							</button>
						</Link>

						{suggestions && (
							<ul className='suggestions'>
								{suggestions.map((el) => (
									<li
										key={el.id}
										// _id  karap koy
										onClick={() => {
											setSearch(el.title)
											dispatch(setSearching([el]))
											setSuggestions([])
											nav(`/search/${el.title}`)
										}}
									>
										{el.title}
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			</div>

			{user?.providerData?.map((el) => (
				<div className='person' key={el.uid}>
					<img
						src={
							el.photoURL
								? el.photoURL
								: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png'
						}
						alt='img'
					/>
					<h3>{el.displayName || 'user'}</h3>
					<button onClick={logOut}>x</button>
				</div>
			))}
		</header>
	)
}

export default Header
