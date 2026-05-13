import { useEffect, useState } from 'react'
import { get } from '../api/client.js'

export default function HealthPage() {
	const [status, setStatus] = useState('idle')
	const [result, setResult] = useState(null)
	const [error, setError] = useState('')

	useEffect(() => {
		let isMounted = true

		const loadHealth = async () => {
			setStatus('loading')
			setError('')
			try {
				const data = await get('/api/health')
				if (isMounted) {
					setResult(data)
					setStatus('success')
				}
			} catch (err) {
				if (isMounted) {
					setError(err.message || 'Unable to reach health endpoint')
					setStatus('error')
				}
			}
		}

		loadHealth()

		return () => {
			isMounted = false
		}
	}, [])

	return (
		<section className='panel'>
			<header className='panel-header'>
				<h2>Health Check</h2>
				<p>Default page hits the API health endpoint.</p>
			</header>

			{status === 'loading' && <p className='status'>Checking API...</p>}
			{status === 'error' && <p className='status error'>{error}</p>}
			{status === 'success' && (
				<pre className='result'>{JSON.stringify(result, null, 2)}</pre>
			)}
		</section>
	)
}
