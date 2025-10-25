import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./Login"
import Signin from "./Signin"
import Dashboard from "./Dashboard"
import Summa from "./Summa"
import { Qspider } from "./Qspider"
import { AddCard } from "./Add-to-card"
import { Profile } from "./Profile"

function App(){
  return (
  <BrowserRouter>
    <Routes>
      <Route path="/profile" element={<Profile/>}></Route>
      <Route path="/"element={<Qspider/>}></Route>
      <Route path="/addcard"element={<AddCard/>}></Route>
      <Route path="/summa" element={<Summa name=""/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/sign" element={<Signin/>}></Route>
      <Route path="/dashboard" element={<Dashboard/>}></Route>
    </Routes>
  </BrowserRouter>
  )
}

export default App
