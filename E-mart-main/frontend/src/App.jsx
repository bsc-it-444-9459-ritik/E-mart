import React from 'react'
import MainRoutes from './Routes/MainRoutes'
import Navbar from './components/Navbar'
import { useLocation } from 'react-router-dom'
import { useSmoothScroll } from './hooks/useSmoothScroll'

const App = () => {
  const location = useLocation()
  const hiddenRoute = ['/login', '/register', '/forgot-password', '/reset-password', '/dashboard', '/purchase']
  const shouldHideNavbar = hiddenRoute.some((route) => location.pathname.startsWith(route))
  const enableSmoothScroll = !shouldHideNavbar

  useSmoothScroll({
    enabled: enableSmoothScroll,
    routeKey: location.pathname,
  })

  return (
    <div className='app-frame'>
      {!shouldHideNavbar && <Navbar />}
      <main className='app-scroll-shell'>
        <MainRoutes />
      </main>
    </div>
  )
}

export default App
