import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useLogoutHook } from '@/hooks/user.hook'
import { useUserStore } from '@/store/userStore'
import { ShoppingCart } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/product', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/report', label: 'Report' },
]

const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const user = useUserStore((state) => state.user)
  const clearUser = useUserStore((state) => state.clearUser)
  const { mutate } = useLogoutHook()

  const logoutHandler = () => {
    mutate()
    clearUser()
  }

  return (
    <nav className='sticky top-0 z-50 border-b border-stone-200/70 bg-white/70 backdrop-blur-xl'>
      <div className='section-shell'>
        <div className='flex min-h-[76px] items-center justify-between gap-4'>
          <Link to='/' className='flex items-center gap-3'>
            <span className='flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-900 text-sm font-bold tracking-[0.2em] text-amber-200'>
              EM
            </span>
            <div>
              <p className='text-lg font-bold text-stone-900'>E-Mart</p>
              <p className='text-xs uppercase tracking-[0.24em] text-stone-500'>Curated commerce</p>
            </div>
          </Link>

          <div className='hidden items-center gap-2 rounded-full border border-stone-200/80 bg-white/75 p-2 md:flex'>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          <div className='flex items-center gap-3'>
            <button
              onClick={() => navigate('/cart')}
              className='relative rounded-full border border-stone-200 bg-white/85 p-3 text-stone-700 shadow-sm hover:-translate-y-0.5 hover:border-stone-300 hover:text-stone-900'
              aria-label='Shopping cart'
            >
              <ShoppingCart className='h-5 w-5' />
              {user?.cartItem?.length > 0 && (
                <span className='absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-[11px] font-bold text-white'>
                  {user.cartItem.length}
                </span>
              )}
            </button>

            <Popover>
              <PopoverTrigger asChild>
                <button className='flex items-center gap-3 rounded-full border border-stone-200 bg-white/85 px-3 py-2 shadow-sm hover:-translate-y-0.5 hover:border-stone-300'>
                  <Avatar className='h-9 w-9'>
                    <AvatarImage src={user?.profilePhoto} alt={user?.name} />
                    <AvatarFallback className='bg-stone-900 text-white text-sm font-medium'>
                      {user?.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className='hidden text-sm font-medium text-stone-900 lg:block'>
                    {user?.name}
                  </span>
                </button>
              </PopoverTrigger>

              <PopoverContent className='w-52 rounded-2xl border-stone-200 p-2' align='end'>
                <div className='flex flex-col gap-1'>
                  <Link
                    to='/profile'
                    className='rounded-xl px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100'
                  >
                    Profile
                  </Link>

                  {user?.owner && (
                    <button
                      onClick={() => navigate('/dashboard')}
                      className='rounded-xl px-3 py-2 text-left text-sm font-medium text-stone-700 hover:bg-stone-100'
                    >
                      Dashboard
                    </button>
                  )}

                  <button
                    onClick={logoutHandler}
                    className='rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50'
                  >
                    Logout
                  </button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
