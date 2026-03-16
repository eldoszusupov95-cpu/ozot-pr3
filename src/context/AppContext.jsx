import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => load('bs_user', null))
  const [users, setUsers]             = useState(() => load('bs_users', {}))
  const [bookings, setBookings]       = useState(() => load('bs_bookings', []))

  useEffect(() => { localStorage.setItem('bs_user',     JSON.stringify(currentUser)) }, [currentUser])
  useEffect(() => { localStorage.setItem('bs_users',    JSON.stringify(users))       }, [users])
  useEffect(() => { localStorage.setItem('bs_bookings', JSON.stringify(bookings))    }, [bookings])

  function register(name, phone, password) {
    const newUser = { name, phone, password }
    setUsers(prev => ({ ...prev, [phone]: newUser }))
    setCurrentUser(newUser)
    return newUser
  }

  function login(phone, password) {
    const user = users[phone]
    if (!user) {
      // автоматическая регистрация если нет пользователя
      const newUser = { name: phone, phone, password }
      setUsers(prev => ({ ...prev, [phone]: newUser }))
      setCurrentUser(newUser)
      return { success: true }
    }
    if (user.password === password) {
      setCurrentUser(user)
      return { success: true }
    }
    return { success: false, error: 'Неверный пароль' }
  }

  function logout() {
    setCurrentUser(null)
    localStorage.removeItem('bs_user')
  }

  function addBooking(booking) {
    setBookings(prev => [booking, ...prev])
  }

  function cancelBooking(id) {
    setBookings(prev =>
      prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b)
    )
  }

  return (
    <AppContext.Provider value={{
      currentUser,
      bookings, addBooking, cancelBooking,
      register, login, logout,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
