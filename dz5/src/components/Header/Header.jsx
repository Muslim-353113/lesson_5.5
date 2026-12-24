import { Layout, Menu } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { routeConfig } from '../../config/route-config.js'
import styles from './Header.module.css'

const items = [
  { key: routeConfig.catalog,   label: 'Каталог' },
  { key: routeConfig.favorites, label: 'Избранные' },
  { key: routeConfig.orders,    label: 'Заказы' },
  { key: routeConfig.cart,      label: 'Корзина' },
  { key: routeConfig.auth,      label: 'Войти' },
]

export function AppHeader() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <Layout.Header className={styles.header}>
      {/* Руна «影» (тень) + логотип */}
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