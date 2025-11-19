import React from 'react'
import './Authentication.scss'
import { FcGoogle } from 'react-icons/fc'
import AuthContext, { useAuth } from '../../../context/AuthContext'
import { useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../../../Firebase'
import { useDispatch } from 'react-redux'
import { getUser } from '../../../toolkit/fireUserSlice'
import { useEffect } from 'react'


const Authentication = () => {
	const { register, signIn,signIhWithGoogle } = useAuth(AuthContext)
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const dispatch = useDispatch()

	const handleRegister = async () => {
		await register(email, password)
		setEmail('')
		setPassword('')
	}
	const handleSignIn = async () => {
		await signIn(email, password)
		setEmail('')
		setPassword('')
	}
	const getUserData = async () => {
		return onAuthStateChanged(auth, (data) => {
			return dispatch(getUser(data))
		})
	}
	useEffect(() => {
		getUserData()
	}, [])
	return (
		<div className='auth'>
			<div className='auth__container'>
				<h2 className='auth__title'>Добро пожаловать</h2>
				<div className='auth__form'>
					<input
						type='email'
						placeholder='Email'
						className='auth__input'
						onChange={(e) => setEmail(e.target.value)}
						value={email}
					/>
					<input
						type='password'
						placeholder='Password'
						className='auth__input'
						onChange={(e) => setPassword(e.target.value)}
						value={password}
					/>
					<button className='auth__btn auth__btn--login' onClick={handleSignIn}>
						Войти
					</button>
					<button
						className='auth__btn auth__btn--register'
						onClick={handleRegister}
					>
						Регистрация
					</button>
					<button className='auth__btn auth__btn--google' onClick={()=> signIhWithGoogle()}>
						<FcGoogle size={20} />
						<span>Войти через Google</span>
					</button>
				</div>
			</div>
		
		</div>
	)
}

export default Authentication
