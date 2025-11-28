import React,{ Suspense } from 'react';
import './App.css';
import { BrowserRouter as Router, Route,Routes } from 'react-router-dom';
import { useEffect,useContext } from 'react';
import { getAuth, onAuthStateChanged } from "firebase/auth";
import Signup from './Pages/Signup';
// import Home from './Pages/Home';
import Login from './Pages/Login';
import { AuthContext } from './store/Context';
import Create from './Components/Create/Create';
// import View from './Components/View/View';
import Post from './store/PostContext';

const Home = React.lazy(() => import('./Pages/Home'));
const View = React.lazy(() => import('./Components/View/View'));





function App() {
  const auth = getAuth();

  const{setUser}=useContext(AuthContext)
  useEffect(()=>{
    onAuthStateChanged(auth, (user) => {
     setUser(user)
    });
    
  })
  return (
    <div>
      <Post>
      <Router>
        <Routes>
         <Route path='/' element={ <Suspense fallback={<div>Loaddddding...</div>}>
        <Home />
      </Suspense>} />
      
          <Route path='/signup' element={<Signup />} />
          <Route path='/login' element={<Login />} />
          <Route path='/sell' element={<Create />} />
          <Route path='/view' element={<Suspense fallback={<div><h3>Loading...</h3></div>}><View /></Suspense>} />
        </Routes>
      </Router>  
      </Post>

    </div>
  );
}

export default App;
