import Login from './pages/LoginPage'
import Order from './pages/OrdersPage'
import { BrowserRouter, Routes, Route,Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login"></Navigate>} />
        <Route path="/login" element={<Login />} />
        <Route path="/order" element={<ProtectedRoute><Order /></ProtectedRoute>} />
      </Routes>
      
    </BrowserRouter>
    
  )
}

export default App
