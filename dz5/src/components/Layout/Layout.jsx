import { Outlet, useLocation, Link } from 'react-router-dom'
import { Breadcrumb, Layout, theme } from 'antd'
import { AppHeader } from '../Header/Header.jsx'
import { routeConfig } from '../../config/route-config.js'
import styles from './Layout.module.css'
import { AppFilters } from '../AppFilters/AppFilters.jsx'

const { Content, Footer } = Layout

const BreadcrumbLabels = {
  [routeConfig.catalog]:   'Каталог',
  [routeConfig.favorites]: 'Избранные',
  [routeConfig.orders]:    'Заказы',
  [routeConfig.cart]:      'Корзина',
  [routeConfig.auth]:      'Войти',
}

export function AppLayout() {
  const { token } = theme.useToken()
  const currentYear = new Date().getFullYear()
  const { pathname } = useLocation()

  const breadcrumbItems = [
    {
      title: pathname === '/'
        ? 'Главная'
        : <Link to="/" className={styles.crumbLink}>Главная</Link>,
    },
  ]

  if (pathname !== '/') {
    const label = BreadcrumbLabels[pathname]
    breadcrumbItems.push({ title: label ?? 'Страница' })
  }

  return (
    <Layout className={styles.layout}>
      <AppHeader />

      <Content className={styles.content}>
        <div className={styles.breadcrumbWrap}>
          <Breadcrumb
            separator={<span className={styles.separator}>⚔</span>}
            items={breadcrumbItems}
            className={styles.breadcrumb}
          />
          <AppFilters/>
        </div>

        <div
          className={styles.card}
          style={{
            background: token.colorBgContainer,
            borderRadius: token.borderRadiusLG,
          }}
        >
          <Outlet />
        </div>
      </Content>

      <Footer className={styles.footer}>
        <span className={styles.footerRune}>⚔</span>
        <span>
          Weapon Design © {currentYear} · Created by Muslim
        </span>
        <span className={styles.footerRune}>⚔</span>
      </Footer>
    </Layout>
  )
}