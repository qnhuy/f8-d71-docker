import { useState } from 'react'
import { post } from '../api/client.js'

const initialValues = { name: '', price: '0', stock: '0' }

export default function CreateItemPage() {
	const [values, setValues] = useState(initialValues)
	const [errors, setErrors] = useState({})
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [status, setStatus] = useState('idle')
	const [message, setMessage] = useState('')

	const handleChange = (field) => (event) => {
		const { value } = event.target
		setValues((prevValues) => ({ ...prevValues, [field]: value }))
		if (errors[field]) {
			setErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }))
		}
	}

	const validate = () => {
		const nextErrors = {}
		if (!values.name.trim()) {
			nextErrors.name = 'Name is required'
		}
		const priceValue = Number(values.price)
		if (values.price === '' || Number.isNaN(priceValue)) {
			nextErrors.price = 'Price is required'
		}
		const stockValue = Number(values.stock)
		if (values.stock === '' || Number.isNaN(stockValue)) {
			nextErrors.stock = 'Stock is required'
		}
		setErrors(nextErrors)
		return { nextErrors, priceValue, stockValue }
	}

	const onSubmit = async (event) => {
		event.preventDefault()
		const { nextErrors, priceValue, stockValue } = validate()
		if (Object.keys(nextErrors).length > 0) {
			return
		}

		setIsSubmitting(true)
		setStatus('loading')
		setMessage('')
		const payload = {
			name: values.name.trim(),
			price: priceValue,
			stock: stockValue,
		}
		try {
			console.log(payload)
			await post('/api/items', payload)
			setStatus('success')
			setMessage('Item created successfully.')
			setValues(initialValues)
			setErrors({})
		} catch (err) {
			setStatus('error')
			setMessage(err.message || 'Unable to create item.')
		} finally {
			setIsSubmitting(false)
		}
	}

	return (
		<section className='panel'>
			<header className='panel-header'>
				<h2>Create Item</h2>
				<p>Submit a new item to the inventory API.</p>
			</header>

			<form
				className='form'
				autoComplete='off'
				onSubmit={onSubmit}
			>
				<label className='field'>
					<span>Name</span>
					<input
						type='text'
						placeholder='Item name'
						autoComplete='off'
						value={values.name}
						onChange={handleChange('name')}
					/>
					{errors.name && (
						<span className='field-error'>
							{errors.name}
						</span>
					)}
				</label>

				<label className='field'>
					<span>Price</span>
					<input
						type='number'
						step='0.01'
						min='0'
						autoComplete='off'
						value={values.price}
						onChange={handleChange('price')}
					/>
					{errors.price && (
						<span className='field-error'>
							{errors.price}
						</span>
					)}
				</label>

				<label className='field'>
					<span>Stock</span>
					<input
						type='number'
						min='0'
						autoComplete='off'
						value={values.stock}
						onChange={handleChange('stock')}
					/>
					{errors.stock && (
						<span className='field-error'>
							{errors.stock}
						</span>
					)}
				</label>

				<button
					className='button'
					type='submit'
					disabled={isSubmitting}
				>
					{isSubmitting ? 'Saving...' : 'Create Item'}
				</button>
			</form>

			{status !== 'idle' && (
				<p className={`status ${status === 'error' ? 'error' : ''}`}>
					{message}
				</p>
			)}
		</section>
	)
}
