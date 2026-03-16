import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import BookingPage from './pages/BookingPage'
import SuccessPage from './pages/SuccessPage'
import MyBookingsPage from './pages/MyBookingsPage'

function PrivateRoute({ children }) {
  const { currentUser } = useApp()
  return currentUser ? children : <Navigate to="/login" replace />
}

function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"            element={<HomePage />} />
        <Route path="/register"    element={<RegisterPage />} />
        <Route path="/login"       element={<LoginPage />} />
        <Route path="/booking"     element={<PrivateRoute><BookingPage /></PrivateRoute>} />
        <Route path="/success"     element={<PrivateRoute><SuccessPage /></PrivateRoute>} />
        <Route path="/mybookings"  element={<PrivateRoute><MyBookingsPage /></PrivateRoute>} />
        <Route path="*"            element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
