import './App.css'
import{BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import Home from './components/Home.jsx';
import CreatePost from './components/CreatePost.jsx';
import Login from './components/Login.jsx';
import Logout from './components/Logout.jsx';
import Navbar from './components/Navbar.jsx';
import { useState } from 'react';

function App() {
  const [isAuth, setIsAuth] = useState(localStorage.getItem("isAuth"));

  return (
  <Router >
    <Navbar isAuth={isAuth}/>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/createpost" 
      element={<CreatePost isAuth={isAuth}/>}></Route>
      <Route path="/login" element={<Login setIsAuth={setIsAuth}/>}></Route>
      <Route path="/logout" element={<Logout setIsAuth={setIsAuth}/>}></Route>
    </Routes>
  </Router>
  );


}

export default App
