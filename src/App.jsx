import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Welcome from './components/Welcome'
import Login from './components/Login'
import Register from './components/Register'
import EmployeeDashboard from './components/EmployeeDashboard'


function App() {
  
  return (
    <div>
      <Routes>

        <Route path='/' element={<Welcome/>}> </Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/employeedashboard' element={<EmployeeDashboard/>}></Route>



      </Routes>
    </div>
  )
}

export default App
