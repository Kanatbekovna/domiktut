import React from 'react'
import './Request.scss'
import requestImg from '../../../../assets/images/request.png'
import { useState } from 'react'

const Request = () => {
	const [isModal, setIsModal] = useState(false)
	const [name, setName] = useState('')
	const [phone, setPhone] = useState('')
	const [description, setDescription] = useState('')
	function sabmitToTelegram() {
		let my_id = '-1002887985221'
		let token = '8326901155:AAF9jDSgblJlwy_KfYxZfAgmxCL_wkvRPEM'
		let api = `https://api.telegram.org/bot${token}/sendMessage`

		let message = `🛒 <b>New home</b>\n\n`
		message += `Name of user:${name}`
		message += `Phone:${phone}`
		message += `Descriction:${description}`

		if (
			name.trim() === '' ||
			phone.trim() === '' ||
			description.trim() === ''
		) {
			alert('Заполните пустые ячейки!')
		} else {
			if (name.length < 3 || phone.length > 13 ) {
				alert('hbjgh')
			} else {
				fetch(api, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						chat_id: my_id,
						parse_mode: 'HTML',
						text: message,
					}),
				})
					.then((res) => {
						if (res.ok) {
							alert('Успешно отправлено ')
						} else {
							alert('Ошибка при отправке ')
						}
						setName('')
						setPhone('')
						setDescription('')
					})
					.catch((err) => {
						console.error(err)
						alert('Ошибка соединения ')
					})
			}
		}
	}
	return (
		<div
			id='request'
			style={{
				background: `url("${requestImg}") no-repeat top/cover`,
			}}
		>
			<div className='container'>
				<div className='request'>
					<h1>Хотите сдать дом?</h1>
					<p>
						Оставьте заявку и мы свяжемся <br /> с вами для уточнения деталей
					</p>
					<button onClick={() => setIsModal(true)}>Оставить заявку</button>
				</div>
				<div className='modal' style={{ display: isModal ? 'block' : 'none' }}>
					<h2 onClick={() => setIsModal(false)}>x</h2>
					<div className='inputs'>
						<input
							type='text'
							placeholder='Name'
							onChange={(e) => setName(e.target.value)}
							value={name}
						/>
						<input
							type='text'
							placeholder='Phone'
							onChange={(e) => setPhone(e.target.value)}
							value={phone}
						/>
						<textarea
							name=''
							id=''
							placeholder='Description'
							onChange={(e) => setDescription(e.target.value)}
							value={description}
						></textarea>
						<button onClick={() => sabmitToTelegram()}>Отправить</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Request
