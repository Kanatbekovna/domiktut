import {
	createUserWithEmailAndPassword,
	GoogleAuthProvider,
	signInWithEmailAndPassword,
	signInWithPopup,
	signOut,
} from 'firebase/auth'
import React from 'react'
import { useContext } from 'react'
import { createContext } from 'react'
import { auth } from '../Firebase'
const authContext = createContext()
export const useAuth = () => useContext(authContext)
const AuthContext = ({ children }) => {
	function register(email, password) {
		return createUserWithEmailAndPassword(auth, email, password)
	}
	function signIn(email, password) {
		try {
			console.log('Succses')

			return signInWithEmailAndPassword(auth, email, password)
		} catch (error) {
			console.log(error.message)
		}
	}
	const providerGoogle =  new GoogleAuthProvider()
	function signIhWithGoogle() {
		return signInWithPopup(auth, providerGoogle)
	}
	function logOut() {
		return signOut(auth)
	}
	return (
		<authContext.Provider
			value={{
				register,
				signIn,
				logOut,
				signIhWithGoogle,
			}}
		>
			{children}
		</authContext.Provider>
	)
}

export default AuthContext
