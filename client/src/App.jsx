import React from 'react'
import { Routes, Route, Link } from "react-router-dom";
import Register from './pages/Register';
import Profile from './pages/Profile';
import Login from './pages/Login';
import AdminLogn from './pages/AdminLogn'
import  Dashboard  from './pages/Dashbord';
import PrivateRoute from './PrivateRoute';
import AdminPrivate from './AdminPrivate';
import { Home } from './pages/Home';
const App = () => {
  return (
    <>
     <Routes>
      <Route path='/admin' element={<AdminLogn/>}/>
      <Route path='/Dashbord' element={<AdminPrivate><Dashboard/></AdminPrivate>}/>

      <Route path='/' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      
      <Route path='/profile' element={
        <PrivateRoute>
        <Profile/>
      </PrivateRoute>}/>

      <Route path='/Home' element={ <PrivateRoute><Home/></PrivateRoute>}
      />
     </Routes>
     </>
  )
}

export default App