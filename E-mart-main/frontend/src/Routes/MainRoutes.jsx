import Login from '@/Pages/Auth/Login'
import Register from '@/Pages/Auth/Register'
import ForgotPassword from '@/Pages/Auth/ForgotPassword'
import ResetPassword from '@/Pages/Auth/ResetPassword'
import Home from '@/Pages/User/Home'
import Profile from '@/Pages/User/Profile'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './Protectedroutes'
import { AdminRoute } from './AdminRoute'
import Product from '@/Pages/User/Product'
import Dashboard from '@/Pages/Admin/Dashboard'
import AnalyticDashboard from '@/Pages/Admin/AnalyticDashboard'
import ProductDashboard from '@/Pages/Admin/ProductDashboard'
import SingleProduct from '@/Pages/User/SingleProduct'
import CartPage from '@/Pages/User/CartPage'
import Purchase from '@/Pages/User/Purchase'
import AboutUs from '@/Pages/User/AboutUs'
import ContactUs from '@/Pages/User/ContactUs'
import ReportPage from '@/Pages/User/ReportPage'

const MainRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<ProtectedRoute><Home/></ProtectedRoute>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/register' element={<Register/>} />
      <Route path='/forgot-password' element={<ForgotPassword/>} />
      <Route path='/reset-password/:token' element={<ResetPassword/>} />
      <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>} />
      <Route path='/product' element={<ProtectedRoute><Product/></ProtectedRoute>} />
      <Route path='/product/:id' element={<ProtectedRoute><SingleProduct/></ProtectedRoute>} />
      <Route path='/cart' element={<ProtectedRoute><CartPage/></ProtectedRoute>} />
      <Route path='/purchase' element={<ProtectedRoute><Purchase/></ProtectedRoute>} />
      <Route path='/about' element={<ProtectedRoute><AboutUs/></ProtectedRoute>} />
      <Route path='/contact' element={<ProtectedRoute><ContactUs/></ProtectedRoute>} />
      <Route path='/report' element={<ProtectedRoute><ReportPage/></ProtectedRoute>} />

      <Route path='/dashboard' element={<ProtectedRoute><AdminRoute><Dashboard/></AdminRoute></ProtectedRoute>}>
        <Route index element={<ProtectedRoute><AdminRoute><AnalyticDashboard/></AdminRoute></ProtectedRoute>} />
        <Route path='product' element={<ProtectedRoute><AdminRoute><ProductDashboard/></AdminRoute></ProtectedRoute>} />
      </Route>
    </Routes>
  );
}

export default MainRoutes;
