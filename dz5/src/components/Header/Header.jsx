import { Layout, Menu } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { routeConfig } from '../../config/route-config.js'
import { useSession } from '../../hooks/use-session.js'
import styles from './Header.module.css'

export function AppHeader() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isAuthenticate = useSession((state) => state.isAuthenticate)

  const items = [
    { key: routeConfig.catalog,   label: 'Каталог' },
    { key: routeConfig.favorites, label: 'Избранные' },
    { key: routeConfig.orders,    label: 'Заказы' },
    { key: routeConfig.cart,      label: 'Корзина' },
    { key: routeConfig.auth,      label: isAuthenticate ? 'Выйти' : 'Войти' },
  ]

  return (
    <Layout.Header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.rune}>影</span>
        <span className={styles.logoText}>Weapon Design</span>
      </div>

      <Menu
        onClick={(e) => navigate(e.key)}
        theme="dark"
        mode="horizontal"
        selectedKeys={[pathname]}
        items={items}
        className={styles.menu}
        style={{ flex: 1, minWidth: 0, background: 'transparent', borderBottom: 'none' }}
      />
    </Layout.Header>
  )
}