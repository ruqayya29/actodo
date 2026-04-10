import { useState } from 'react'
import Header from './components/Header'
import Cards from './components/Cards'
import TodoContainer from './components/TodoContainer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Landing from './pages/Landing'



function App()

{
    const [users,setusers]=useState(
    [
      {
        username:"abc",
        password:"123"
      }
    ]
  )
   return(

<div>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Login users={users} setusers={setusers}/>}></Route>
    <Route path='/signup' element={<Signup users={users} setusers={setusers}/>}></Route>
    <Route path='/landing' element={<Landing/>}></Route>
  </Routes>
  </BrowserRouter>
</div>
)
}

export default App
