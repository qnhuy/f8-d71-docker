import { useEffect, useState } from 'react'
import { get } from '../api/client.js'

export default function ItemListPage() {
	const [items, setItems] = useState([])
	const [status, setStatus] = useState('idle')
	const [error, setError] = useState('')

	useEffect(() => {
		let isMounted = true

		const loadItems = async () => {
			setStatus('loading')
			setError('')
			try {
				const response = await get('/api/items')
				const rows = Array.isArray(response?.data) ? response.data : []
				if (isMounted) {
					setItems(rows)
					setStatus('success')
				}
			} catch (err) {
				if (isMounted) {
					setError(err.message || 'Unable to load items')
					setStatus('error')
				}
			}
		}

		loadItems()

		return () => {
			isMounted = false
		}
	}, [])

	return (
		<section className='panel'>
			<header className='panel-header'>
				<h2>Item List</h2>
				<p>Latest inventory from the API.</p>
			</header>

			{status === 'loading' && <p className='status'>Loading items...</p>}
			{status === 'error' && <p className='status error'>{error}</p>}

			{status === 'success' && (
				<div className='table-wrap'>
					{items.length === 0 ? (
						<p className='status'>No items available.</p>
					) : (
						<table className='table'>
							<thead>
								<tr>
									<th>Name</th>
									<th>Price</th>
									<th>Stock</th>
								</tr>
							</thead>
							<tbody>
								{items.map((item) => (
									<tr key={item.id}>
										<td>{item.name}</td>
										<td>{item.price}</td>
										<td>{item.stock}</td>
									</tr>
								))}
							</tbody>
						</table>
					)}
				</div>
			)}
		</section>
	)
}
