import './App.css'
import { Routes, Route, HashRouter } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HealthPage from './pages/HealthPage.jsx'
import ItemListPage from './pages/ItemListPage.jsx'
import CreateItemPage from './pages/CreateItemPage.jsx'

function App() {
	return (
		<HashRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route path='/' element={<HealthPage />} />
					<Route path='/items' element={<ItemListPage />} />
					<Route path='/items/new' element={<CreateItemPage />} />
				</Route>
			</Routes>
		</HashRouter>
	)
}

export default App
