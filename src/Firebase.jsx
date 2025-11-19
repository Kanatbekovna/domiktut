import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
const firebaseConfig = {
	apiKey: 'AIzaSyD7Tt3NdgavmEyIqzpKXaqtslA_hm4u0lI',
	authDomain: 'domik-41006.firebaseapp.com',
	projectId: 'domik-41006',
	storageBucket: 'domik-41006.firebasestorage.app',
	messagingSenderId: '699847038787',
	appId: '1:699847038787:web:496e3f67df87855a4341f6',
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export default app
