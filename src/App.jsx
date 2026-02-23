import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Site from './site/site'
import Home from './app/home/home'
import Dashboard from './app/home/dashboard'
import Login from './app/login/login'
import Nova_Conta from './app/new_account/nova_conta'
import Reset_Senha from './app/reset_senha/reset_senha'
import Novo_Cliente from './app/components/new_client/novo_cliente'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Site />} />
        <Route path='/login' element={<Login />} />
        <Route path='/app' element={<Home />} />
        <Route path='/app/' element={<Dashboard />} />
        <Route path='/app/nova_conta' element={<Nova_Conta />} />
        <Route path='/app/reset_senha' element={<Reset_Senha />} />
        <Route path='/app/novo_cliente' element={<Novo_Cliente />} />
      </Routes>
    </BrowserRouter>    
  )
}

export default App
