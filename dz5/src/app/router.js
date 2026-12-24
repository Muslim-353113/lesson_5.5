import {createBrowserRouter, redirect} from 'react-router-dom'

import { AppLayout } from '../components/Layout/Layout.jsx'
import { Catalog } from '../pages/catalog'
import { Favorites } from '../pages/favorites'
import { Cart } from '../pages/cart'
import { Orders } from '../pages/orders'
import { Auth } from '../pages/auth'
import { NotFound } from '../pages/not-found'
import {routeConfig} from '../config/route-config.js'

export const router = createBrowserRouter ([
  {
    Component: AppLayout,
    children: [
      { index: true, loader: () => redirect(routeConfig.catalog) },
      { path: routeConfig.catalog, Component: Catalog},
      { path: routeConfig.cart, Component: Cart },
      { path: routeConfig.favorites, Component: Favorites },
      { path: routeConfig.orders, Component: Orders },
      { path: routeConfig.auth, Component: Auth },
      { path: '*', Component: NotFound },
    ]
  }
])