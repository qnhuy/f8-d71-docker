import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Health' },
  { to: '/items', label: 'Items' },
  { to: '/items/new', label: 'Create' },
]

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-kicker">Inventory Console</p>
          <h1>Item Manager</h1>
        </div>
        <nav className="app-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `app-link${isActive ? ' is-active' : ''}`
              }
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
