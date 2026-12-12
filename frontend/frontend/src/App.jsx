// import React from 'react'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Home from './pages/Home'
// // import useGetCurrentUser from './hooks/useGetCurrentUser'
// import Dashboard from './pages/Dashboard'
// import { useSelector } from 'react-redux'
// import Generate from './pages/Generate'
// import WebsiteEditor from './pages/WebsiteEditor'
// import LiveSite from './pages/LiveSite'
// import Pricing from './pages/Pricing'



// const App = () => {
//   // useGetCurrentUser()
//   const {userData} = useSelector(state=>state.user)
//   return (
//     <BrowserRouter>   
//        <Routes>
//          <Route path='/' element={<Home/>}/>
//          <Route path='/dashboard' element={userData?<Dashboard/>:<Home/>}/>
//          <Route path='/generate' element={userData?<Generate/>:<Home/>}/>
//          <Route path='/editor/:id' element={userData?<WebsiteEditor/>:<Home/>}/>
//          <Route path='/site/:id' element={<LiveSite/>}/>
//          <Route path='/pricing' element={<Pricing/>}/>
//        </Routes>
//     </BrowserRouter>
//   )
// }

// export default App



import React from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setUserData } from './redux/userSlice';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Dashboard from './pages/Dashboard';
import Generate from './pages/Generate';
import WebsiteEditor from './pages/WebsiteEditor';
import LiveSite from './pages/LiveSite';


const App = () => {

  const dispatch = useDispatch()
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_SERVER_URL}/api/auth/me`, { withCredentials: true })
      .then(res => dispatch(setUserData(res.data)))
      .catch(() => dispatch(setUserData(null)))
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/generate" element={<Generate />} />
        <Route path="/editor/:id" element={<WebsiteEditor />} />
        <Route path="/site/:id" element={<LiveSite />} />
      </Routes>
    </BrowserRouter >
  );
};

export default App;